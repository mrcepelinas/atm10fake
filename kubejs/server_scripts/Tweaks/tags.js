// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.tags('block', allthemods => {
  // Waystones
  allthemods.add('ftbchunks:interact_whitelist', ['@waystones'])

  // Extreme Reactors
  allthemods.add('c:storage_blocks/yellorium', 'alltheores:uranium_block')

  // Essence Blocks
  allthemods.add('c:storage_blocks/air_essence', 'kubejs:air_essence_block')
  allthemods.add('c:storage_blocks/earth_essence', 'kubejs:earth_essence_block')
  allthemods.add('c:storage_blocks/fire_essence', 'kubejs:fire_essence_block')
  allthemods.add('c:storage_blocks/water_essence', 'kubejs:water_essence_block')
  allthemods.add('c:storage_blocks', [
    '#c:storage_blocks/air_essence',
    '#c:storage_blocks/earth_essence',
    '#c:storage_blocks/fire_essence',
    '#c:storage_blocks/water_essence'
  ])

  //Entangled
  void 0; /* [cleanup] mod not installed: allthemods.add('entangled:invalid_targets', ['@ae2', '@advancedae', '@extendedae', '@megac */

  // Just Dire Things
  allthemods.add('justdirethings:lawnmowerable', '#c:grass')
  allthemods.add('justdirethings:tick_speed_deny', '@industrialforegoingsouls')
  // Saltpeter Block
  allthemods.add('c:storage_blocks/niter', 'kubejs:saltpeter_block')
  allthemods.add('c:storage_blocks/saltpeter', 'kubejs:saltpeter_block')
  allthemods.add('c:storage_blocks', '#c:storage_blocks/niter')

  // Fix Jank with Feral Flares and Enchanting
  allthemods.add("minecraft:replaceable", "torchmaster:invisible_light")
})

ServerEvents.tags('fluid', allthemods => {
  // Pneumaticcraft
  allthemods.add('c:ethanol', 'pneumaticcraft:ethanol')
  void 0; /* [cleanup] mod not installed: allthemods.add("c:experience", "create_enchantment_industry:experience") */
})

ServerEvents.tags('item', allthemods => {
  // Extreme Reactors (using config/almostunified/tags.json)
  // allthemods.add('c:ingots/yellorium', 'alltheores:uranium_ingot')
  void 0; /* [cleanup] mod not installed: allthemods.add('c:storage_blocks/raw_yellorium', 'bigreactors:raw_yellorium_block') */

  // Tiny Coal
  void 0; /* [cleanup] mod not installed: allthemods.add('atm10:tiny_coals', [ 'utilitarian:tiny_coal', 'actuallyadditions:tiny_coal */
  void 0; /* [cleanup] mod not installed: allthemods.add('atm10:tiny_charcoals', [ 'utilitarian:tiny_charcoal', 'actuallyadditions:t */

  // Allthemodium Alloy Dusts
  void 0; /* [cleanup] mod not installed: allthemods.add('c:dusts/unobtainium_allthemodium_alloy', 'allthemodium:unobtainium_allthem */
  void 0; /* [cleanup] mod not installed: allthemods.add('c:dusts/unobtainium_vibranium_alloy', 'allthemodium:unobtainium_vibranium_ */
  void 0; /* [cleanup] mod not installed: allthemods.add('c:dusts/vibranium_allthemodium_alloy', 'allthemodium:vibranium_allthemodiu */
  allthemods.add('c:dusts', [
    '#c:dusts/unobtainium_allthemodium_alloy',
    '#c:dusts/unobtainium_vibranium_alloy',
    '#c:dusts/vibranium_allthemodium_alloy',
  ])

  allthemods.add('c:storage_blocks', '#c:storage_blocks/raw_crimson_iron')
  allthemods.add('c:storage_blocks', '#c:storage_blocks/raw_azure_silver')

  // Essence Blocks
  allthemods.add('c:storage_blocks/air_essence', 'kubejs:air_essence_block')
  allthemods.add('c:storage_blocks/earth_essence', 'kubejs:earth_essence_block')
  allthemods.add('c:storage_blocks/fire_essence', 'kubejs:fire_essence_block')
  allthemods.add('c:storage_blocks/water_essence', 'kubejs:water_essence_block')
  allthemods.add('c:storage_blocks', [
    '#c:storage_blocks/air_essence',
    '#c:storage_blocks/earth_essence',
    '#c:storage_blocks/fire_essence',
    '#c:storage_blocks/water_essence'
  ])

  // Bibliocraft compat
  // Ars Elemental Books
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:air_caster_tome')
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:fire_caster_tome')
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:water_caster_tome')
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:earth_caster_tome')
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:anima_caster_tome')
  allthemods.add('minecraft:bookshelf_books', 'ars_elemental:manipulation_caster_tome')

  // More books
  allthemods.add('minecraft:bookshelf_books', 'patchouli:guide_book')
  allthemods.add('minecraft:bookshelf_books', 'evilcraft:origins_of_darkness')
  allthemods.add('minecraft:bookshelf_books', 'ae2:guide')
  allthemods.add('minecraft:bookshelf_books', 'powah:book')
  void 0; /* [cleanup] mod not installed: allthemods.add('minecraft:bookshelf_books', 'actuallyadditions:booklet') */

  // Forbiden Arcanus Stellar Blacklist
  allthemods.add('forbidden_arcanus:modifier/eternal_incompatible', [
    'ars_additions:undying_charm',
    'modularbees:electrode_copper',
    'modularbees:electrode_iron',
    'modularbees:electrode_gold',
    'modularbees:electrode_netherite',
    
    
    
    
    
	"#alltheores:ore_hammers"
  ])

  // Overdrive
  void 0; /* [cleanup] mod not installed: allthemods.add("industrialization_overdrive:multi_processing_array_blacklist", [ "modern_i */
  
  // Trial Vault Repeatability for Iron's Spellbooks Boss Keys
  void 0; /* [cleanup] mod not installed: allthemods.add("repeatable_trial_vaults:can_reset_trial_vaults", [ "irons_spellbooks:decre */
  
  void 0; /* [cleanup] mod not installed: allthemods.add("c:sandstone/venus_sandstone", ["ad_astra:venus_sandstone"]) */
})

ServerEvents.tags('entity_type', allthemods => {

  allthemods.add('c:bosses', [
    
    "cataclysm:amethyst_crab",
    "cataclysm:ancient_remnant",
    "cataclysm:coralssus",
    "cataclysm:ender_golem",
    "cataclysm:ender_guardian",
    "cataclysm:ignis",
    "cataclysm:ignited_revenant",
    "cataclysm:kobolediator",
    "cataclysm:maledictus",
    "cataclysm:modern_remnant",
    "cataclysm:netherite_monstrosity",
    "cataclysm:the_baby_leviathan",
    "cataclysm:the_harbinger",
    "cataclysm:the_leviathan",
    "cataclysm:the_prowler",
    "cataclysm:wadjet",        
    "#neoforge:bosses"
  ])

  if (Platform.isLoaded("eternal_starlight")) {
    void 0; /* [cleanup] mod not installed: allthemods.add('c:bosses', [ "eternal_starlight:starlight_golem", "eternal_starlight:the_g */
  }

  allthemods.add('c:capturing_not_supported', 'mekanism:robit');
    
  void 0; /* [cleanup] mod not installed: allthemods.add('allthemods:jank_blacklist', [ "@iceandfire", 'ars_nouveau:animated_block', */
  
  allthemods.add('ars_nouveau:jar_blacklist', "the_bumblezone:bee_queen")
  void 0; /* [cleanup] mod not installed: allthemods.add('apothic_spawners:blacklisted_from_spawners', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('enderio:soul_vial_blacklist', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('industrialforegoing:mob_duplicator_blacklist', '#allthemods:jank_blacklist */
  void 0; /* [cleanup] mod not installed: allthemods.add('industrialforegoing:mob_crusher_blacklist', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('justdirethings:paradox_deny', '#allthemods:jank_blacklist'); */
  void 0; /* [cleanup] mod not installed: allthemods.add('tombstone:unhandled_tamable', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('mob_grinding_utils:no_swab', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('mob_grinding_utils:no_spawn', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('enderio:spawner_blacklist', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('ars_additions:source_spawner_denylist', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('oritech:spawner_blacklist', '#allthemods:jank_blacklist') */
  void 0; /* [cleanup] mod not installed: allthemods.add('occultism:soul_shattered_deny_list', '#allthemods:jank_blacklist') */  

})

ServerEvents.tags('worldgen/structure', allthemods => {
  // Cataclysm
  void 0; /* [cleanup] mod not installed: allthemods.add('cataclysm:berserker_spawn', "betterfortresses:fortress"); */
});

ServerEvents.tags('enchantment', allthemods => {
  // Apoth Enchanting
  allthemods.remove('minecraft:non_treasure', "apothic_enchanting:miners_fervor");
});

ServerEvents.tags('block_entity_type', allthemods => {
  // Apoth Enchanting
  void 0; /* [cleanup] mod not installed: allthemods.remove('packingtape:blacklist/problematic', ["extrastorage:block_16384k_fluid", */
});

ServerEvents.tags('item', allthemods => {
  // Fix dyenamicandfriends
    
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:crops/pumpkin', [ "dyenamicsandfriends:chromacarvings_cherenkov_pumpk */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins/carved', [ "dyenamicsandfriends:chromacarvings_cherenkov_car */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins/jack_o_lanterns', [ "dyenamicsandfriends:chromacarvings_cher */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins', [ "dyenamicsandfriends:chromacarvings_cherenkov_pumpkin",  */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:enchantable/equippable', [ "dyenamicsandfriends:chromacarving */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:enchantable/vanishing', [ "dyenamicsandfriends:chromacarvings */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:enchantable/crossbow',["allthemodium:unobtainium_crossbow"]) */
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:enchantable/bow',["allthemodium:allthemodium_bow"]) */
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:enchantable/equippable',["allthemodium:vibranium_shield"]) */
  void 0; /* [cleanup] mod not installed: allthemods.remove("c:tools/bow",["allthemodium:allthemodium_bow"]) */
  void 0; /* [cleanup] mod not installed: allthemods.remove("c:tools/crossbow",["allthemodium:unobtainium_crossbow"]) */
  void 0; /* [cleanup] mod not installed: allthemods.remove("c:tools/shield",["allthemodium:vibranium_shield"]) */
})

ServerEvents.tags('block', allthemods => {
  // Fix dyenamicandfriends

  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins', [ "dyenamicsandfriends:chromacarvings_cherenkov_pumpkin",  */
    
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins/carved', [ "dyenamicsandfriends:chromacarvings_cherenkov_car */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('c:pumpkins/jack_o_lanterns', [ "dyenamicsandfriends:chromacarvings_cher */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:mineable/axe', [ "dyenamicsandfriends:chromacarvings_cherenko */
  
  void 0; /* [cleanup] mod not installed: allthemods.remove('minecraft:sword_efficient', [ "dyenamicsandfriends:chromacarvings_chere */
})

ServerEvents.tags('worldgen/biome', allthemods => {
  // JustDireThings
  void 0; /* [cleanup] mod not installed: allthemods.add('justdirethings:unstable_portal_fluid_viable', ["nullscape:crystal_peaks",  */
  allthemods.add("c:mushroom",["#c:is_mushroom"])
});

ServerEvents.tags('mob_effect', allthemods => {
  
  allthemods.add('irons_spellbooks:cleanse_immune', [
    "cataclysm:ghost_sickness"
  ]);

});

// cataclysm:ghost_sickness


// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.


