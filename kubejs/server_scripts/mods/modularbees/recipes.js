// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
  allthemods.remove({ id: 'modularbees:electrode_copper' })
  allthemods.remove({ id: 'modularbees:electrode_iron' })
  allthemods.remove({ id: 'modularbees:electrode_gold' })
  allthemods.remove({ id: 'modularbees:electrode/electrode_gold' })
  allthemods.remove({ id: 'modularbees:electrode/electrode_netherite' })
  allthemods.remove({ id: 'modularbees:scented_plank' })
  allthemods.remove({ id: 'modularbees:modular_beehive_core' })
  allthemods.remove({ id: 'modularbees:modular_beehive_part' })
  allthemods.remove({ id: 'modularbees:modular_alveary' })
  allthemods.remove({ id: 'modularbees:modular_feeder' })
  allthemods.remove({ id: 'modularbees:modular_overclocker' })

  allthemods.recipes.modularbees.overclocker_electrode('modularbees:electrode_gold', 1.8);
  allthemods.recipes.modularbees.overclocker_electrode('modularbees:electrode_netherite', 2.25);

  allthemods.shaped(
    Item.of('modularbees:electrode_copper'),
    [
      ' NG',
      ' BN',
      'I  '
    ], {
      N: '#c:ingots/netherite',
      G: '#c:storage_blocks/gold',
      B: "#c:storage_blocks/copper",
      I: '#c:ingots/copper'
    }).id('allthemods:modularbees/electrode_copper')

  allthemods.shaped(
    Item.of('modularbees:electrode_iron'),
    [
      ' NG',
      ' BN',
      'I  '
    ], {
      N: 'modularbees:electrode_copper',
      G: '#c:storage_blocks/gold',
      B: "#c:storage_blocks/iron",
      I: '#c:ingots/iron'
    }).id('allthemods:modularbees/electrode_iron')

  allthemods.shaped(
    Item.of('modularbees:electrode_gold'),
    [
      ' NG',
      ' BN',
      'I  '
    ], {
      N: 'modularbees:electrode_iron',
      G: '#c:storage_blocks/gold',
      B: "#c:storage_blocks/gold",
      I: '#c:ingots/gold'
    }).id('allthemods:modularbees/electrode_gold')

  void 0; /* [cleanup] mod not installed: allthemods.shaped( Item.of('modularbees:scented_plank', 4), [ 'NHN', 'PPP', 'NHN' ], { N:  */

  void 0; /* [cleanup] mod not installed: allthemods.shaped( Item.of('modularbees:modular_beehive_core'), [ 'POP', 'UBU', 'PAP' ], { */

  void 0; /* [cleanup] mod not installed: allthemods.shaped( Item.of('modularbees:modular_beehive_part'), [ 'PPP', 'PVP', 'PPP' ], { */

  allthemods.shaped(
    Item.of('modularbees:modular_beehive_feeder'),
    [
      ' P ',
      'PFP',
      ' P '
    ], {
      P: 'modularbees:modular_beehive_part',
      F: 'productivebees:feeder'
    }).id('allthemods:modularbees/modular_beehive_feeder')

  void 0; /* [cleanup] mod not installed: allthemods.shaped( Item.of('modularbees:modular_beehive_alveary'), [ 'EPE', 'PNP', 'EPE' ] */

  allthemods.shaped(
    Item.of('modularbees:modular_beehive_overclocker'),
    [
      'PBP',
      'BOB',
      'PBP'
    ], {
      P: 'modularbees:modular_beehive_part',
      B: 'minecraft:iron_bars',
      O: 'productivelib:upgrade_productivity_4'
    }).id('allthemods:modularbees/modular_beehive_overclocker')
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.