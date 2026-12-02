// Flag Wars: the two flag blocks.
// Textures: kubejs/assets/kubejs/textures/block/pink_flag.png and yellow_flag.png
// (KubeJS uses kubejs:block/<name> by default, so no texture call is needed.)
// Every optional builder call is wrapped, so a renamed method in a KubeJS
// update only logs a warning instead of breaking the block.
(function () {
  const flags = [
    { id: 'pink_flag', name: 'Pink Flag' },
    { id: 'yellow_flag', name: 'Yellow Flag' }
  ]
  function tryCall(label, fn) {
    try { fn() } catch (e) { console.warn('[Flag Wars] ' + label + ' skipped: ' + e) }
  }
  StartupEvents.registry('block', event => {
    flags.forEach(f => {
      const b = event.create(f.id)
      tryCall('displayName', () => b.displayName(f.name))
      tryCall('soundType', () => b.soundType('wool'))
      tryCall('hardness', () => b.hardness(-1))
      tryCall('resistance', () => b.resistance(3600000))
      tryCall('tagBlock dragon_immune', () => b.tagBlock('minecraft:dragon_immune'))
      tryCall('tagBlock wither_immune', () => b.tagBlock('minecraft:wither_immune'))
      tryCall('item stack size', () => b.item(item => item.maxStackSize(1)))
    })
  })
})()
