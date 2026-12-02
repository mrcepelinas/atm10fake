// =====================================================================
//  FLAG WARS - Pink vs Yellow capture the flag
//
//  Base dimension: kubejs:flagwars (flat world). Each team owns a
//  2x2-chunk plot (32x32 blocks); everything in between is neutral.
//
//  - Right-click the ENEMY flag (raids open)  -> you carry their flag
//  - Right-click YOUR flag while carrying it   -> capture, +1 point
//  - Sneak + right-click YOUR flag (raids closed) -> pick it up and
//    place it somewhere else inside your plot (hide it!)
//  - The flag goes home if the carrier dies, logs out, leaves the
//    dimension, teleports, stashes/drops it, or after 10 minutes.
//
//  Admin: /flagwars setup | team pink|yellow|none <player> | raid on|off | reset
//  Players: /flagwars base | leave | status
// =====================================================================
(function () {
  const DIM = 'kubejs:flagwars'
  const GROUND = 44            // top grass layer; players stand at y=45
  const RETURN_SECONDS = 600   // a carried flag goes home after this long
  const MOVE_SECONDS = 300     // time to re-place your own flag
  const TEAMS = ['pink', 'yellow']
  const ENEMY = { pink: 'yellow', yellow: 'pink' }
  const COLOR = { pink: '§d', yellow: '§e' }
  const NAME = { pink: 'Pink', yellow: 'Yellow' }
  const ITEM = { pink: 'kubejs:pink_flag', yellow: 'kubejs:yellow_flag' }
  // 2x2 chunk plots (chunk aligned), 64 neutral blocks between them
  const PLOT = {
    pink: { x0: -64, x1: -33, z0: -16, z1: 15, flag: [-48, 45, 0], spawn: [-62, 45, 0], yaw: -90 },
    yellow: { x0: 32, x1: 63, z0: -16, z1: 15, flag: [47, 45, 0], spawn: [61, 45, 0], yaw: 90 }
  }

  // ---------------------------------------------------------- state
  let S = null
  function fresh() {
    return {
      raid: false,
      score: { pink: 0, yellow: 0 },
      teams: {}, names: {}, ret: {},
      flags: {
        pink: { home: PLOT.pink.flag.slice(), state: 'home', carrier: null, carrierName: null, since: 0, last: null },
        yellow: { home: PLOT.yellow.flag.slice(), state: 'home', carrier: null, carrierName: null, since: 0, last: null }
      }
    }
  }
  function load(server) {
    if (S) return S
    let raw = ''
    try { raw = String(server.persistentData.getString('flagwars')) } catch (e) { raw = '' }
    try { S = raw ? JSON.parse(raw) : fresh() } catch (e) { S = fresh() }
    // migrate saves from the old Pink vs Blue version
    if (S.score && S.score.blue !== undefined) { S.score.yellow = S.score.blue; delete S.score.blue }
    if (S.flags && S.flags.blue) { S.flags.yellow = S.flags.blue; delete S.flags.blue }
    if (S.ret && S.ret.blue !== undefined) { S.ret.yellow = S.ret.blue; delete S.ret.blue }
    Object.keys(S.teams || {}).forEach(k => { if (S.teams[k] === 'blue') S.teams[k] = 'yellow' })
    return S
  }
  function save(server) {
    server.persistentData.putString('flagwars', JSON.stringify(S))
  }

  // ---------------------------------------------------------- helpers
  const now = () => Math.floor(Date.now() / 1000)
  const run = (server, cmd) => server.runCommandSilent(cmd)
  const inDim = (level) => String(level.dimension).indexOf(DIM) >= 0
  const uuidOf = (p) => String(p.uuid)
  const teamOf = (p) => S.teams[uuidOf(p)] || null
  const isAdmin = (p) => p.hasPermissions(2) && p.isCreative()
  const fmt = (team) => COLOR[team] + NAME[team] + '§r'

  function plotAt(x, z) {
    for (const t of TEAMS) {
      const P = PLOT[t]
      if (x >= P.x0 && x <= P.x1 && z >= P.z0 && z <= P.z1) return t
    }
    return null
  }

  function findPlayer(server, uuid) {
    let found = null
    server.players.forEach(p => { if (uuidOf(p) === uuid) found = p })
    return found
  }

  function countItem(p, id) {
    let n = 0
    const inv = p.inventory
    for (let i = 0; i < inv.getContainerSize(); i++) {
      const s = inv.getItem(i)
      if (!s.isEmpty() && String(s.id) === id) n += s.count
    }
    try {
      const c = p.containerMenu.getCarried()
      if (c && !c.isEmpty() && String(c.id) === id) n += c.count
    } catch (e) { }
    return n
  }

  function setFlagBlock(server, team, pos) {
    run(server, `execute in ${DIM} run setblock ${pos[0]} ${pos[1]} ${pos[2]} ${ITEM[team]}`)
  }

  function updateScoreboard(server) {
    run(server, `scoreboard players set Pink flagwars ${S.score.pink}`)
    run(server, `scoreboard players set Yellow flagwars ${S.score.yellow}`)
  }

  function sound(server, name) {
    run(server, `execute as @a at @s run playsound ${name} master @s ~ ~ ~ 1 1`)
  }

  function title(server, text, color) {
    run(server, `title @a times 5 40 10`)
    run(server, `title @a title {"text":"${text}","color":"${color}","bold":true}`)
  }

  // Send a flag back to its home block.
  function returnFlag(server, team, reason) {
    const f = S.flags[team]
    if (f.carrier) {
      const p = findPlayer(server, f.carrier)
      if (p) run(server, `clear ${p.username} ${ITEM[team]}`)
    }
    setFlagBlock(server, team, f.home)
    f.state = 'home'; f.carrier = null; f.carrierName = null; f.since = 0; f.last = null
    save(server)
    if (reason) server.tell(`§7[Flag Wars] ${fmt(team)}§7 flag returned home: ${reason}`)
  }

  function status(team) {
    const f = S.flags[team]
    if (f.state === 'home') return `${fmt(team)} flag: at home`
    if (f.state === 'moving') return `${fmt(team)} flag: being moved by ${f.carrierName}`
    return `${fmt(team)} flag: §cSTOLEN§r by ${f.carrierName}`
  }
  function statusText() {
    return `§6[Flag Wars]§r ${fmt('pink')} ${S.score.pink} - ${S.score.yellow} ${fmt('yellow')}   ` +
      `Raids: ${S.raid ? '§aOPEN' : '§cclosed'}§r\n` + status('pink') + '\n' + status('yellow')
  }

  // ---------------------------------------------------------- right-clicking a flag
  TEAMS.forEach(flagTeam => {
    BlockEvents.rightClicked(ITEM[flagTeam], event => {
      // the hand is a Java enum: compare its name, not the object
      if (String(event.hand).toUpperCase().indexOf('MAIN') < 0) return
      try { onFlagClick(event, flagTeam) } catch (e) {
        console.error('[Flag Wars] right-click error: ' + e)
        try { event.player.tell('\u00a7c[Flag Wars] error: ' + e) } catch (e2) { }
      }
      event.cancel() // must be last: cancel() ends the handler
    })
  })

  function onFlagClick(event, flagTeam) {
      const p = event.player
      const server = event.server
      load(server)
      if (!inDim(event.block.level)) { p.tell('\u00a7cFlags only work in the Flag Wars dimension (/flagwars base).'); return }
      const myTeam = teamOf(p)
      if (!myTeam) { p.tell('§cYou are not in a Flag Wars team.'); return }
      const pos = [event.block.x, event.block.y, event.block.z]

      if (flagTeam === myTeam) {
        const enemy = ENEMY[myTeam]
        const ef = S.flags[enemy]
        // CAPTURE: carrying the enemy flag to your own flag
        if (ef.state === 'carried' && ef.carrier === uuidOf(p)) {
          S.score[myTeam]++
          returnFlag(server, enemy, null)
          updateScoreboard(server)
          save(server)
          server.tell(`§6[Flag Wars] ${COLOR[myTeam]}${p.username}§6 captured the ${fmt(enemy)}§6 flag! ` +
            `${fmt('pink')} ${S.score.pink} - ${S.score.yellow} ${fmt('yellow')}`)
          title(server, `${NAME[myTeam].toUpperCase()} SCORES!`, myTeam === 'pink' ? 'light_purple' : 'yellow')
          sound(server, 'minecraft:ui.toast.challenge_complete')
          return
        }
        // MOVE: sneak + right-click your own flag while raids are closed
        if (p.isShiftKeyDown()) {
          if (S.raid) { p.tell('§cYou can only move your flag while raids are closed.'); return }
          if (p.inventory.getFreeSlot() < 0) { p.tell('§cMake room in your inventory first.'); return }
          const f = S.flags[myTeam]
          f.state = 'moving'; f.carrier = uuidOf(p); f.carrierName = String(p.username)
          f.since = now(); f.last = [p.x, p.y, p.z]
          event.block.set('minecraft:air')
          p.give(ITEM[myTeam])
          save(server)
          p.tell(`§ePlace your flag anywhere inside your plot within ${MOVE_SECONDS / 60} minutes. Keep it reachable!`)
          return
        }
        p.tell(statusText())
        return
      }

      // STEAL: right-clicking the enemy flag
      const f = S.flags[flagTeam]
      if (!S.raid) { p.tell('§cRaids are closed right now.'); return }
      if (f.state !== 'home') return
      if (p.inventory.getFreeSlot() < 0) { p.tell('§cYour inventory is full!'); return }
      event.block.set('minecraft:air')
      f.home = pos
      f.state = 'carried'; f.carrier = uuidOf(p); f.carrierName = String(p.username)
      f.since = now(); f.last = [p.x, p.y, p.z]
      p.give(ITEM[flagTeam])
      save(server)
      server.tell(`§6[Flag Wars] ${COLOR[myTeam]}${p.username}§6 stole the ${fmt(flagTeam)}§6 flag!`)
      title(server, `${NAME[flagTeam].toUpperCase()} FLAG STOLEN!`, flagTeam === 'pink' ? 'light_purple' : 'yellow')
      sound(server, 'minecraft:entity.ender_dragon.growl')
  }

  // ---------------------------------------------------------- placing / breaking
  BlockEvents.placed(event => {
    const p = event.player
    if (!p) return
    const level = event.block.level
    const id = String(event.block.id)
    const server = event.server
    load(server)
    const isFlag = id === ITEM.pink || id === ITEM.yellow

    if (isFlag) {
      if (isAdmin(p)) return
      const team = id === ITEM.pink ? 'pink' : 'yellow'
      const f = S.flags[team]
      const x = event.block.x, z = event.block.z
      if (!inDim(level) || f.state !== 'moving' || f.carrier !== uuidOf(p) || plotAt(x, z) !== team) {
        p.tell('§cYou can only place your own flag inside your own plot.')
        event.cancel()
        return
      }
      f.home = [x, event.block.y, z]
      f.state = 'home'; f.carrier = null; f.carrierName = null; f.since = 0; f.last = null
      save(server)
      p.tell('§aFlag placed. This is its new home.')
      return
    }

    if (!inDim(level) || isAdmin(p)) return
    const plot = plotAt(event.block.x, event.block.z)
    const myTeam = teamOf(p)
    if (plot && plot === myTeam) return
    if (plot && plot !== myTeam && S.raid && myTeam) return
    p.tell(plot ? '§cYou can only build in the enemy base during raids.' : '§cYou can only build inside your team\'s plot.')
    event.cancel()
  })

  BlockEvents.broken(event => {
    const p = event.player
    if (!p) return
    const level = event.block.level
    if (!inDim(level) || isAdmin(p)) return
    const server = event.server
    load(server)
    const id = String(event.block.id)
    if (id === ITEM.pink || id === ITEM.yellow) { event.cancel(); return }
    const plot = plotAt(event.block.x, event.block.z)
    const myTeam = teamOf(p)
    if (plot && plot === myTeam) return
    if (plot && plot !== myTeam && S.raid && myTeam) return
    p.tell(plot ? '§cYou can only break blocks in the enemy base during raids.' : '§cThe neutral zone is protected.')
    event.cancel()
  })

  // ---------------------------------------------------------- carriers: death, logout, toss
  EntityEvents.death('minecraft:player', event => {
    const server = event.server
    load(server)
    const u = uuidOf(event.entity)
    TEAMS.forEach(t => {
      const f = S.flags[t]
      if (f.state !== 'home' && f.carrier === u) returnFlag(server, t, `${f.carrierName} died`)
    })
  })

  PlayerEvents.loggedOut(event => {
    const server = event.server
    load(server)
    const u = uuidOf(event.player)
    TEAMS.forEach(t => {
      const f = S.flags[t]
      if (f.state !== 'home' && f.carrier === u) returnFlag(server, t, `${f.carrierName} logged out`)
    })
  })

  try {
    ItemEvents.dropped(event => {
      const id = String(event.item.id)
      if (id === ITEM.pink || id === ITEM.yellow) {
        event.player.tell('§cYou can\'t drop a flag.')
        event.cancel()
      }
    })
  } catch (e) { console.warn('[Flag Wars] ItemEvents.dropped not available: ' + e) }

  // Explosions (cannons!) only do damage in the base dimension during raids
  try {
    LevelEvents.beforeExplosion(event => {
      if (!inDim(event.level)) return
      load(event.server)
      if (!S.raid) event.cancel()
    })
  } catch (e) { console.warn('[Flag Wars] LevelEvents.beforeExplosion not available: ' + e) }

  // ---------------------------------------------------------- every second
  ServerEvents.tick(event => {
    const server = event.server
    if (server.tickCount % 20 !== 0) return
    load(server)

    TEAMS.forEach(t => {
      const f = S.flags[t]
      if (f.state === 'home') return
      const p = findPlayer(server, f.carrier)
      if (!p) { returnFlag(server, t, 'carrier is gone'); return }
      if (!inDim(p.level)) { returnFlag(server, t, `${f.carrierName} left the base dimension`); return }
      if (countItem(p, ITEM[t]) === 0) { returnFlag(server, t, `${f.carrierName} no longer has it`); return }
      if (f.last) {
        const dx = p.x - f.last[0], dy = p.y - f.last[1], dz = p.z - f.last[2]
        if (dx * dx + dy * dy + dz * dz > 30 * 30) { returnFlag(server, t, `${f.carrierName} teleported`); return }
      }
      f.last = [p.x, p.y, p.z]
      const limit = f.state === 'moving' ? MOVE_SECONDS : RETURN_SECONDS
      if (now() - f.since > limit) { returnFlag(server, t, 'time ran out'); return }
      if (f.state === 'carried') {
        run(server, `effect give ${p.username} minecraft:glowing 3 0 true`)
        run(server, `effect give ${p.username} minecraft:slowness 3 0 true`)
      }
      try { p.setStatusMessage(`${COLOR[t]}Carrying the ${NAME[t]} flag - ${limit - (now() - f.since)}s left`) } catch (e) { }
    })

    // Stray flag items (e.g. left in a chest) are removed from everyone else
    server.players.forEach(p => {
      if (isAdmin(p)) return
      TEAMS.forEach(t => {
        const f = S.flags[t]
        if (f.state !== 'home' && f.carrier === uuidOf(p)) return
        if (countItem(p, ITEM[t]) > 0) run(server, `clear ${p.username} ${ITEM[t]}`)
      })
    })
  })

  // ---------------------------------------------------------- arena: barrier ring + middle wall
  // Ring of barriers 3 chunks (48 blocks) out from the plots, and a glass wall
  // down the middle while raids are closed. Both only ever replace AIR, so
  // nothing that was built is touched. Removing the middle wall only removes
  // WALL_BLOCK on that one line (x = MID_X).
  const ARENA = { x0: -112, x1: 111, z0: -64, z1: 63 }
  const MID_X = 0
  const WALL_BLOCK = 'minecraft:barrier'

  // fill a box in slices so no single /fill goes over the 32768 block limit
  function fillBox(server, x0, y0, z0, x1, y1, z1, block, filter) {
    const area = (Math.abs(x1 - x0) + 1) * (Math.abs(z1 - z0) + 1)
    const step = Math.max(1, Math.floor(32768 / area))
    for (let y = y0; y <= y1; y += step) {
      const yTop = Math.min(y1, y + step - 1)
      run(server, `execute in ${DIM} run fill ${x0} ${y} ${z0} ${x1} ${yTop} ${z1} ${block} replace ${filter}`)
    }
  }

  // load a strip of chunks, run fn a moment later, then unload the strip again
  function withLoaded(server, x0, z0, x1, z1, fn) {
    run(server, `execute in ${DIM} run forceload add ${x0} ${z0} ${x1} ${z1}`)
    const go = () => {
      try { fn() } catch (e) { console.error('[Flag Wars] arena build error: ' + e) }
      run(server, `execute in ${DIM} run forceload remove ${x0} ${z0} ${x1} ${z1}`)
    }
    try { server.scheduleInTicks(40, () => go()) } catch (e) { go() }
  }

  // Permanent box around the arena: 4 walls, a floor at y=0 and a roof at y=255.
  // Built one 16-block-wide strip at a time: load the strip, wait, fill, unload,
  // then the next strip. Slower (~15 s) but reliable. Only replaces air.
  function buildRing(server, done) {
    const A = ARENA
    const strips = []
    for (let x = A.x0; x <= A.x1; x += 16) strips.push([x, Math.min(A.x1, x + 15)])
    const barrier = (x0, y0, z0, x1, y1, z1) => fillBox(server, x0, y0, z0, x1, y1, z1, 'minecraft:barrier', 'minecraft:air')
    const reloadPlots = () => TEAMS.forEach(t => {
      const P = PLOT[t]
      run(server, `execute in ${DIM} run forceload add ${P.x0} ${P.z0} ${P.x1} ${P.z1}`)
    })
    const step = (i) => {
      if (i >= strips.length) { reloadPlots(); if (done) done(); return }
      const sx0 = strips[i][0], sx1 = strips[i][1]
      run(server, `execute in ${DIM} run forceload add ${sx0} ${A.z0} ${sx1} ${A.z1}`)
      const work = () => {
        try {
          barrier(sx0, 0, A.z0, sx1, 0, A.z1)        // floor
          barrier(sx0, 255, A.z0, sx1, 255, A.z1)    // roof
          barrier(sx0, 0, A.z0, sx1, 255, A.z0)      // north wall piece
          barrier(sx0, 0, A.z1, sx1, 255, A.z1)      // south wall piece
          if (sx0 === A.x0) barrier(A.x0, 0, A.z0, A.x0, 255, A.z1) // west wall
          if (sx1 === A.x1) barrier(A.x1, 0, A.z0, A.x1, 255, A.z1) // east wall
        } catch (e) { console.error('[Flag Wars] ring strip error: ' + e) }
        run(server, `execute in ${DIM} run forceload remove ${sx0} ${A.z0} ${sx1} ${A.z1}`)
        reloadPlots()
        step(i + 1)
      }
      try { server.scheduleInTicks(20, () => work()) } catch (e) { work() }
    }
    step(0)
  }

  function setMiddleWall(server, up) {
    withLoaded(server, MID_X, ARENA.z0 + 1, MID_X, ARENA.z1 - 1, () => {
      if (up) fillBox(server, MID_X, 1, ARENA.z0 + 1, MID_X, 254, ARENA.z1 - 1, WALL_BLOCK, 'minecraft:air')
      else fillBox(server, MID_X, 1, ARENA.z0 + 1, MID_X, 254, ARENA.z1 - 1, 'minecraft:air', WALL_BLOCK)
    })
  }

  // when the wall goes up, send anyone on the wrong side back to their spawn
  function sendHome(server) {
    server.players.forEach(p => {
      if (!inDim(p.level)) return
      const t = teamOf(p)
      if (!t) return
      const wrongSide = (t === 'pink' && p.x >= MID_X) || (t === 'yellow' && p.x < MID_X)
      if (!wrongSide) return
      const sp = PLOT[t].spawn
      run(server, `execute in ${DIM} run tp ${p.username} ${sp[0]} ${sp[1]} ${sp[2]} ${PLOT[t].yaw} 0`)
      p.tell('§eRaids closed: you were sent back to your base.')
    })
  }

  // ---------------------------------------------------------- commands
  ServerEvents.commandRegistry(event => {
    const Commands = event.commands
    const Arguments = event.arguments
    const op = (src) => src.hasPermission(2)

    function reply(ctx, msg) {
      const p = ctx.source.player
      if (p) p.tell(msg); else console.info(msg.replace(/§./g, ''))
    }

    function setTeam(ctx, team) {
      const server = ctx.source.server
      load(server)
      const target = Arguments.PLAYER.getResult(ctx, 'target')
      const u = uuidOf(target)
      if (team === 'none') {
        delete S.teams[u]
        run(server, `team leave ${target.username}`)
      } else {
        S.teams[u] = team
        S.names[u] = String(target.username)
        run(server, `team join fw_${team} ${target.username}`)
      }
      save(server)
      reply(ctx, `${target.username} -> ${team === 'none' ? 'no team' : fmt(team)}`)
      return 1
    }

    function setRaid(ctx, on) {
      const server = ctx.source.server
      load(server)
      S.raid = on
      // a flag being moved when raids open goes straight home
      TEAMS.forEach(t => { if (on && S.flags[t].state === 'moving') returnFlag(server, t, 'raids opened') })
      save(server)
      setMiddleWall(server, !on)
      if (!on) sendHome(server)
      server.tell(on ? '§6[Flag Wars] §aRAIDS ARE OPEN!' : '§6[Flag Wars] §cRaids are closed.')
      if (on) { title(server, 'RAIDS OPEN', 'gold'); sound(server, 'minecraft:event.raid.horn') }
      return 1
    }

    // Builds one 32x32 stone pillar (bedrock y0, stone y1-40, dirt y41-43, grass y44).
    // Only if the plot is still empty (bedrock corner missing), so it never
    // overwrites what players built. Fills are split to stay under 32768 blocks.
    function buildPillar(server, t) {
      const P = PLOT[t]
      const box = (y0, y1, block) =>
        run(server, `execute in ${DIM} if block ${P.x0} 0 ${P.z0} minecraft:air run fill ${P.x0} ${y0} ${P.z0} ${P.x1} ${y1} ${P.z1} ${block}`)
      box(1, 20, 'minecraft:stone')
      box(21, 40, 'minecraft:stone')
      box(41, 43, 'minecraft:dirt')
      box(44, 44, 'minecraft:grass_block')
      box(0, 0, 'minecraft:bedrock') // last: it marks the pillar as built
    }

    // Team-coloured sides from y=0 up to the outline, so the pillar looks pink/yellow from outside.
    // Only replaces the pillar's own stone/dirt/grass/bedrock, never player blocks.
    function paintPillar(server, t) {
      const P = PLOT[t]
      const mat = t === 'pink' ? 'minecraft:pink_concrete' : 'minecraft:yellow_concrete'
      const faces = [
        [P.x0, P.z0, P.x1, P.z0], [P.x0, P.z1, P.x1, P.z1],
        [P.x0, P.z0, P.x0, P.z1], [P.x1, P.z0, P.x1, P.z1]
      ]
      const from_ = ['minecraft:stone', 'minecraft:dirt', 'minecraft:grass_block', 'minecraft:bedrock']
      if (t === 'yellow') from_.push('minecraft:blue_concrete') // repaint the old blue sides
      faces.forEach(f => from_.forEach(from =>
        run(server, `execute in ${DIM} run fill ${f[0]} 0 ${f[1]} ${f[2]} ${GROUND - 1} ${f[3]} ${mat} replace ${from}`)))
    }

    function setup(ctx) {
      const server = ctx.source.server
      load(server)
      run(server, 'scoreboard objectives add flagwars dummy {"text":"Flag Wars","color":"gold"}')
      run(server, 'scoreboard objectives setdisplay sidebar flagwars')
      run(server, 'team add fw_pink {"text":"Pink"}')
      run(server, 'team modify fw_pink color light_purple')
      run(server, 'team modify fw_pink friendlyFire false')
      run(server, 'team remove fw_blue') // old Pink vs Blue team
      run(server, 'scoreboard players reset Blue flagwars')
      run(server, 'team add fw_yellow {"text":"Yellow"}')
      run(server, 'team modify fw_yellow color yellow')
      run(server, 'team modify fw_yellow friendlyFire false')
      run(server, 'team join fw_pink Pink')
      run(server, 'team join fw_yellow Yellow')
      TEAMS.forEach(t => {
        const P = PLOT[t]
        run(server, `execute in ${DIM} run forceload add ${P.x0} ${P.z0} ${P.x1} ${P.z1}`)
      })
      reply(ctx, '\u00a7e[Flag Wars] Loading the plots...')
      // give the force-loaded chunks a moment before filling them
      const finish = () => {
        TEAMS.forEach(t => {
          const P = PLOT[t]
          const mat = t === 'pink' ? 'minecraft:pink_concrete' : 'minecraft:yellow_concrete'
          buildPillar(server, t)
          paintPillar(server, t)
          run(server, `execute in ${DIM} run fill ${P.x0} ${GROUND} ${P.z0} ${P.x1} ${GROUND} ${P.z0} ${mat}`)
          run(server, `execute in ${DIM} run fill ${P.x0} ${GROUND} ${P.z1} ${P.x1} ${GROUND} ${P.z1} ${mat}`)
          run(server, `execute in ${DIM} run fill ${P.x0} ${GROUND} ${P.z0} ${P.x0} ${GROUND} ${P.z1} ${mat}`)
          run(server, `execute in ${DIM} run fill ${P.x1} ${GROUND} ${P.z0} ${P.x1} ${GROUND} ${P.z1} ${mat}`)
          if (S.flags[t].state === 'home') setFlagBlock(server, t, S.flags[t].home)
        })
        updateScoreboard(server)
        save(server)
        setMiddleWall(server, !S.raid)
        server.tell('\u00a7e[Flag Wars] Building the barrier box (walls, floor, roof)... about 15 seconds.')
        buildRing(server, () => server.tell('\u00a7a[Flag Wars] Barrier box finished.'))
        server.tell('\u00a7a[Flag Wars] Setup done: coloured pillars, flags, scoreboard, barrier box (walls, floor, roof) and middle wall are ready.')
      }
      try { server.scheduleInTicks(40, () => finish()) } catch (e) { finish() }
      return 1
    }

    function reset(ctx) {
      const server = ctx.source.server
      load(server)
      TEAMS.forEach(t => {
        if (S.flags[t].state !== 'home') returnFlag(server, t, null)
        run(server, `execute in ${DIM} run setblock ${S.flags[t].home[0]} ${S.flags[t].home[1]} ${S.flags[t].home[2]} minecraft:air`)
        S.flags[t].home = PLOT[t].flag.slice()
        setFlagBlock(server, t, S.flags[t].home)
      })
      S.score = { pink: 0, yellow: 0 }
      S.raid = false
      updateScoreboard(server)
      save(server)
      setMiddleWall(server, true)
      sendHome(server)
      server.tell('§6[Flag Wars] Scores reset, flags back at their starting spots, raids closed.')
      return 1
    }

    function base(ctx) {
      const p = ctx.source.player
      if (!p) return 0
      const server = ctx.source.server
      load(server)
      const team = teamOf(p)
      if (!team) { p.tell('§cAsk an admin to put you in a team first.'); return 0 }
      if (!inDim(p.level)) {
        S.ret[uuidOf(p)] = { dim: String(p.level.dimension), x: p.x, y: p.y, z: p.z }
        save(server)
      }
      const s = PLOT[team].spawn
      run(server, `execute in ${DIM} run tp ${p.username} ${s[0]} ${s[1]} ${s[2]} ${PLOT[team].yaw} 0`)
      p.tell(`§aWelcome to the ${fmt(team)}§a base. Your plot is outlined in your colour.`)
      return 1
    }

    function leave(ctx) {
      const p = ctx.source.player
      if (!p) return 0
      const server = ctx.source.server
      load(server)
      const r = S.ret[uuidOf(p)]
      if (r) run(server, `execute in ${r.dim} run tp ${p.username} ${r.x} ${r.y} ${r.z}`)
      else run(server, `execute in minecraft:overworld run tp ${p.username} 0 100 0`)
      return 1
    }

    const teamBranch = (team) => Commands.literal(team)
      .then(Commands.argument('target', Arguments.PLAYER.create(event)).executes(ctx => setTeam(ctx, team)))

    event.register(Commands.literal('flagwars')
      .then(Commands.literal('base').executes(ctx => base(ctx)))
      .then(Commands.literal('leave').executes(ctx => leave(ctx)))
      .then(Commands.literal('status').executes(ctx => {
        load(ctx.source.server)
        const me = ctx.source.player
        const mine = me ? (teamOf(me) ? fmt(teamOf(me)) : '\u00a7cnone \u00a77(ask an admin: /flagwars team pink|yellow <name>)') : '-'
        reply(ctx, statusText() + '\nYour team: ' + mine)
        return 1
      }))
      .then(Commands.literal('setup').requires(op).executes(ctx => setup(ctx)))
      .then(Commands.literal('reset').requires(op).executes(ctx => reset(ctx)))
      .then(Commands.literal('raid').requires(op)
        .then(Commands.literal('on').executes(ctx => setRaid(ctx, true)))
        .then(Commands.literal('off').executes(ctx => setRaid(ctx, false))))
      .then(Commands.literal('team').requires(op)
        .then(teamBranch('pink'))
        .then(teamBranch('yellow'))
        .then(teamBranch('none')))
    )
  })
})()
