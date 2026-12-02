// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMod 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

const runicYEET = [
    'forbidden_arcanus:corrupted_arcane_crystal_block'
]

RecipeViewerEvents.removeEntriesCompletely('item', allthemods => {
    void 0; /* [cleanup] mod not installed: allthemods.remove('quarryplus:adv_quarry') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('allthetweaks:greg_star') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('allthetweaks:greg_star_block') */

    for (let i = 1; i < 10; i++) {
        void 0; /* [cleanup] mod not installed: allthemods.remove(`allthecompressed:greg_star_block_${i}x`) */
    }

    //allthemods.remove('relics:researching_table')
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_chemical_storage_block") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_chemical_storage_disk") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_chemical_storage_part") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_fluid_storage_block") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_fluid_storage_disk") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_fluid_storage_part") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_item_storage_block") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_item_storage_disk") */
    void 0; /* [cleanup] mod not installed: allthemods.remove("extradisks:infinite_item_storage_part") */

    let $DyeColor = Java.loadClass("net.minecraft.world.item.DyeColor")
    for (let color of $DyeColor.values()) {
        allthemods.remove(`/refinedstorage:${color}_.*/`)
    }

    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:scrap') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:scrap_box') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:empty_crystal') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:uu_matter') */
    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:ambient_gas_collector') */
    allthemods.remove(/mekmm:.*replicat.*/)
    allthemods.remove(/mekmm:.*recycl.*/)
    allthemods.remove(/mekmm:.*planting.*/)
    void 0; /* [cleanup] mod not installed: allthemods.remove('mekmm:cnc_lathe') */
    allthemods.remove(/mekmm:.*lathing.*/)
    allthemods.remove(/mekmm:.*rolling_mill.*/)

    allthemods.remove("supplementaries:faucet")
})

// RecipeViewerEvents.removeEntriesCompletely('mekanism:chemical', allthemods => {
//
//     allthemods.remove('mekmm:uu_matter')
//     allthemods.remove('mekmm:unstable_dimensional_gas')
// })

RecipeViewerEvents.removeRecipes(event => {
    void 0; /* [cleanup] mod not installed: event.remove(["xycraft_machines:extractor/enderio/grains_of_infinity"]) */
})

RecipeViewerEvents.removeEntries('item', allthemods => {
    for (let yeet of runicYEET) {
        allthemods.remove(yeet)
    }

    // From JEI blacklist.json
    allthemods.remove([
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        "mekanism:creative_chemical_tank",
        "mekanism:creative_fluid_tank",
        "mekanism:creative_bin",
        
        
        
        "functionalstorage:creative_vending_upgrade",
        "enderio:creative_power",
        "ae2:creative_storage_cell",
        "mysticalagriculture:creative_soulium_dagger",
        "modularrouters:creative_module",
        
        
        "pneumaticcraft:creative_upgrade",
        
        
        
        
        
        
        
        "ftbquests:stage_barrier",
        "ftbquests:barrier",
        "forbidden_arcanus:draco_arcanus_boots",
        "forbidden_arcanus:draco_arcanus_leggings",
        "forbidden_arcanus:draco_arcanus_chestplate",
        "forbidden_arcanus:draco_arcanus_helmet",
        "forbidden_arcanus:draco_arcanus_scepter",
        "forbidden_arcanus:draco_arcanus_hoe",
        "forbidden_arcanus:draco_arcanus_axe",
        "forbidden_arcanus:draco_arcanus_pickaxe",
        "forbidden_arcanus:draco_arcanus_shovel",
        "forbidden_arcanus:draco_arcanus_sword",
        "forbidden_arcanus:draco_arcanus_staff",
        "naturesaura:multiblock_maker",
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        "mifa:speed_addon_7"]
    )

    if (Platform.isLoaded("hyperbox")) {
        void 0; /* [cleanup] mod not installed: allthemods.remove("hyperbox:hyperbox") */
    }

    allthemods.remove(stack => {
        if (stack.id == "evilcraft:dark_tank") {
            // console.log("stack is: " + stack.id)
            let component = stack.get("cyclopscore:fluid_content")
            // console.log("component is: " + component)
            if (component) return true
        }
        return false
    })

})

RecipeViewerEvents.addInformation('item', allthemods => {
    allthemods.add('justdirethings:polymorphic_catalyst', [
        '§8Drop a §cPolymorphic Catalyst§8 into §1Water§8 to get Polymorphic Fluid'
    ])
    allthemods.add('justdirethings:portal_fluid_catalyst', [
        '§8Drop a §dPortal Fluid Catalyst§8 into Polymorphic Fluid§8 in t§dThe End§8 to get §5Unstable Portal Fluid'
    ])
})

RecipeViewerEvents.addInformation('fluid', allthemods => {
    allthemods.add("advanced_ae:quantum_infusion_source", [
        '§8In the Reaction Chamber: §e4000mb of Water§8 + §e1x Quantum Infused Dust§8 = §b1000mb of Quantum Infusion'
    ])
    allthemods.add("justdirethings:polymorphic_fluid_source", [
        '§8Drop a §cPolymorphic Catalyst§8 into §bWater§8 to get Polymorphic Fluid'
    ])
    allthemods.add("justdirethings:unstable_portal_fluid_source", [
        '§8Drop a §dPortal Fluid Catalyst§8 into §dPolymorphic Fluid§8 in §5The End§8 to get §5Unstable Portal Fluid'
    ])
})

RecipeViewerEvents.removeCategories(allthemods => {
    allthemods.remove(["minecraft:grindstone"])
})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
