// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.recipes(allthemods => {
    allthemods.shaped('minecraft:dragon_head',
        [
            'AAA',
            'BPB',
            'AAA'
        ],{
        A: 'hostilenetworks:end_prediction',
        P: 'hostilenetworks:prediction[hostilenetworks:data_model="hostilenetworks:wither"]',
        B: 'minecraft:dragon_breath'
    })
})

ServerEvents.generateData('after_mods', allthemods => {
    void 0; /* [cleanup] mod not installed: allthemods.json('hostilenetworks:data_models/enderman.json', { "entity": "minecraft:enderm */
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
