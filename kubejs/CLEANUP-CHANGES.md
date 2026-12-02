# KubeJS cleanup for ATM10FAKE (v4)

Removes references to mods that are not in this pack (left over from the real ATM10 scripts).
Every change is marked in the scripts with a `[cleanup]` comment. Disabled files keep their content as `*.js.disabled`.

## Original recipes brought back
- buildinggadgets2:gadget_building  (mods/Building Gadgets/Recipes.js)
- justdirethings:upgrade_orexray  (mods/JustDireThings/Recipes.js)
- mekanism:atomic_disassembler  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:meka_tool  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_helmet  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_bodyarmor  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_pants  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_boots  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:module_energy_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_radiation_shielding_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_excavation_escalation_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_silk_touch_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_fortune_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_gravitational_modulating_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_elytra_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_gyroscopic_stabilization_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_motorized_servo_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_magnetic_attraction_unit  (mods/Mekanism/Rebalance/Units.js)
- productivelib:upgrade_productivity_4  (mods/Productive Bees/Recipes.js)

## Server script files disabled
- mods/Actually Additions/Recipes.js  [farmingforblockheads, actuallyadditions]
- mods/Additional Lights/Recipes.js  [additional_lights]
- mods/AllTheTweaks/Recipes.js  [allthetweaks, allthecompressed]
- mods/Allthemodium/Recipes.js  [allthemodium, material #c:plates/allthemodium, material #c:plates/vibranium, material #c:ingots/allthemodium, material #c:plates/unobtainium, material #c:ingots/vibranium]
- mods/Eternal Starlight/Recipes.js  [eternal_starlight]
- mods/ExtremeReactors/Recipes.js  [bigreactors]
- mods/Handcrafted/Recipes.js  [handcrafted]
- mods/Hyperbox/Recipes.js  [hyperbox]
- mods/Hyperbox/hyperbox.js  [hyperbox]
- mods/Ice and Fire/Recipes.js  [iceandfire]
- mods/Ice and Fire/tags.js  [iceandfire]
- mods/Indusrial Foregoing/Laser Drill.js  [industrialforegoing, shiny]
- mods/Integrated Dynamics/Basin.js  [integrateddynamics, xycraft_machines]
- mods/Laser Bridges & Doors/Recipes.js  [laserbridges]
- mods/Minecolonies/Recipes.js  [minecolonies]
- mods/Mining Gadgets/Recipes.js  [mininggadgets, material #c:nuggets/allthemodium]
- mods/Modern Industrialization/Cobble_Gen.js  [modern_industrialization]
- mods/Modern Industrialization/Electric_Blast_Furnace.js  [modern_industrialization]
- mods/Modern Industrialization/Replicator.js  [modern_industrialization]
- mods/Modern Industrialization/distillation.js  [modern_industrialization]
- mods/Powah/tags.js  [allthecompressed]
- mods/Quarryplus/Recipes.js  [quarryplus]
- mods/Railcraft Reborn/tags.js  [railcraft]
- mods/SushiGoCrafting/tags.js  [sushigocrafting, twilightforest, cookingforblockheads, minecolonies]
- mods/Theurgy/tags.js  [theurgy]
- mods/industrialforegoingsouls/recipes.js  [industrialforegoingsouls]
- mods/mifa/recipes.js  [industrialforegoing]
- mods/rftools/Recipes.js  [rftoolsbuilder, rftoolsbase, rftoolsutility, material #c:nuggets/allthemodium]
- mods/Indusrial Foregoing/Dissolution Chamber.js  [industrialforegoing]

## Server script files edited
- Tweaks/clearing_recipes.js: 1 change(s)
- Tweaks/recipes.js: 4 change(s)
- Tweaks/recipes_fix.js: 18 change(s)
- Tweaks/tags.js: 47 change(s)
- Unification/crops.js: 130 change(s)
- mods/Actually Additions/Crusher.js: 10 change(s)
- mods/Actually Additions/Fluid_Fuels.js: 2 change(s)
- mods/AdditionalEnchantedMiner/Recipes.js: 2 change(s)
- mods/AdvancedAE/Recipes.js: 5 change(s)
- mods/AllTheOres/Recipes.js: 4 change(s)
- mods/Applied Energistics/Recipes.js: 1 change(s)
- mods/Biomes Weve Gone/tags.js: 2 change(s)
- mods/Building Gadgets/Recipes.js: 2 change(s)
- mods/Building Gadgets/tags.js: 1 change(s)
- mods/Draconic Evolution/draconic_evo.js: 8 change(s)
- mods/EnderIO/sagMill.js: 3 change(s)
- mods/Entangled/Recipes.js: 4 change(s)
- mods/Eternal Starlight/Datapacks.js: 16 change(s)
- mods/Explorer's Compass/Recipes.js: 2 change(s)
- mods/ExtendedAE/InfinityCellRecipes.js: 38 change(s)
- mods/Hostile Neural Networks/Recipes.js: 1 change(s)
- mods/Immersive Engineering/Compatibility.js: 19 change(s)
- mods/Immersive Engineering/Crusher.js: 1 change(s)
- mods/Indusrial Foregoing/Dissolution Chamber.js: 5 change(s)
- mods/Integrated Dynamics/Squeezer.js: 7 change(s)
- mods/Irons Spells Spellbooks/Recipes.js: 1 change(s)
- mods/JustDireThings/Recipes.js: 2 change(s)
- mods/Mekanism/Compatibility.js: 1 change(s)
- mods/Mekanism/Rebalance/Gear.js: 7 change(s)
- mods/Mekanism/Rebalance/Units.js: 11 change(s)
- mods/Mekanism/Recipes.js: 9 change(s)
- mods/Mekanism/ore_processing.js: 19 change(s)
- mods/Minecolonies/tags.js: 241 change(s)
- mods/Modern Industrialization/AE_Compat.js: 8 change(s)
- mods/Modern Industrialization/Aluminum.js: 6 change(s)
- mods/Modern Industrialization/Quarry.js: 6 change(s)
- mods/Modern Industrialization/Vacuum Freezer.js: 1 change(s)
- mods/MysticalAgriculture/AwakenedEssenceCrafting.js: 2 change(s)
- mods/MysticalAgriculture/Compatibility.js: 3 change(s)
- mods/MysticalAgriculture/Crops.js: 1 change(s)
- mods/MysticalAgriculture/FusionCrafting.js: 7 change(s)
- mods/MysticalAgriculture/Recipes.js: 8 change(s)
- mods/MysticalAgriculture/Tags.js: 3 change(s)
- mods/Pams Harvestcraft/salt.js: 6 change(s)
- mods/Powah/Energizing.js: 2 change(s)
- mods/Productive Bees/Recipes.js: 2 change(s)
- mods/Productive Bees/Tags.js: 1 change(s)
- mods/Reliquary/Recipes.js: 2 change(s)
- mods/Silent Gear/Recipes.js: 86 change(s)
- mods/Theurgy/liquefaction.js: 3 change(s)
- mods/Time In A Bottle/Recipes.js: 2 change(s)
- mods/mekmm/recipes.js: 16 change(s)
- mods/modularbees/recipes.js: 4 change(s)

## Client script files edited
- RecipeViewer.js: 67 change(s)
- tooltips.js: 1 change(s)

## Also
- Mekanism ore processing no longer generated for Silent Gear metals (crimson_iron, azure_silver): fixes the in-game 'Broken tags in Mekanism recipes' warning.
- MysticalAgriculture recipes using essences that don't exist here removed (darkstone, entro, sky_steel, unexplored_wood).
- Datapack tags and data maps: 254 entries for missing mods removed.
- Removed the Occultism ritual recipe from data/.
- startup_scripts and config: unchanged.

## Left alone on purpose (from the mods themselves, harmless)
- Iron Furnaces' Allthemodium/Vibranium/Unobtainium upgrade recipes
- Dungeons Arise advancements find_thornborn_towers / find_fishing_hut
- The Bumblezone trade entries for items that don't exist
