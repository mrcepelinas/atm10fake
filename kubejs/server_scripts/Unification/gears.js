// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {

    allthemods.remove({ id: 'enderio:iron_gear'})
    allthemods.remove({ id: 'enderio:wood_gear_corner'})
    allthemods.remove({ id: 'pneumaticcraft:compressed_iron_gear'})

    allthemods.shaped('pneumaticcraft:compressed_iron_gear', [' C ', 'CNC', ' C '], {
        C: 'pneumaticcraft:ingot_iron_compressed',
        N: 'minecraft:iron_nugget'
    }).id('allthemods:pneumaticcraft/compressed_iron_gear')

})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.