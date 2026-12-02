# KubeJS cleanup for ATM10FAKE

Removed references to mods that are not in this pack (they came from the real ATM10 scripts).
Every change is marked in the scripts with a `[cleanup]` comment, and disabled files keep their content as `*.js.disabled`.

## Script files disabled (whole file was for a mod you don't have)
- mods/Actually Additions/Recipes.js  [farmingforblockheads, actuallyadditions]
- mods/Additional Lights/Recipes.js  [additional_lights]
- mods/AllTheTweaks/Recipes.js  [allthetweaks]
- mods/Allthemodium/Recipes.js  [allthemodium, allthemods]
- mods/Eternal Starlight/Recipes.js  [eternal_starlight]
- mods/ExtremeReactors/Recipes.js  [bigreactors]
- mods/Handcrafted/Recipes.js  [handcrafted]
- mods/Hyperbox/Recipes.js  [hyperbox]
- mods/Hyperbox/hyperbox.js  [hyperbox]
- mods/Ice and Fire/Recipes.js  [iceandfire]
- mods/Ice and Fire/tags.js  [iceandfire]
- mods/Indusrial Foregoing/Dissolution Chamber.js  [industrialforegoing, industrialforegoingsouls]
- mods/Indusrial Foregoing/Laser Drill.js  [industrialforegoing, shiny]
- mods/Integrated Dynamics/Basin.js  [integrateddynamics, xycraft_machines]
- mods/Minecolonies/Recipes.js  [minecolonies]
- mods/Mining Gadgets/Recipes.js  [mininggadgets]
- mods/Modern Industrialization/Cobble_Gen.js  [modern_industrialization, atm]
- mods/Modern Industrialization/Electric_Blast_Furnace.js  [modern_industrialization]
- mods/Modern Industrialization/Replicator.js  [modern_industrialization]
- mods/Modern Industrialization/Vacuum Freezer.js  [modern_industrialization]
- mods/Modern Industrialization/distillation.js  [modern_industrialization]
- mods/Powah/tags.js  [allthecompressed]
- mods/Quarryplus/Recipes.js  [quarryplus]
- mods/Railcraft Reborn/tags.js  [railcraft]
- mods/SushiGoCrafting/tags.js  [sushigocrafting, twilightforest, cookingforblockheads, minecolonies]
- mods/Theurgy/tags.js  [theurgy]
- mods/enderman overhaul/recipes.js  [allthemods]
- mods/industrialforegoingsouls/recipes.js  [industrialforegoingsouls]
- mods/mifa/recipes.js  [industrialforegoing]
- mods/rftools/Recipes.js  [rftoolsbuilder, rftoolsbase, rftoolsutility]

## Script files edited (only the lines that need missing mods)
- Tweaks/recipes.js: 6 change(s)
- Tweaks/recipes_fix.js: 18 change(s)
- Tweaks/tags.js: 52 change(s)
- Unification/crops.js: 136 change(s)
- Unification/gears.js: 1 change(s)
- Unification/sawing.js: 0 change(s)
- Unification/tools.js: 6 change(s)
- mods/Actually Additions/Crusher.js: 9 change(s)
- mods/Actually Additions/Fluid_Fuels.js: 2 change(s)
- mods/AdditionalEnchantedMiner/Recipes.js: 2 change(s)
- mods/AdvancedAE/Recipes.js: 5 change(s)
- mods/AllTheOres/Recipes.js: 4 change(s)
- mods/Applied Energistics/Recipes.js: 5 change(s)
- mods/Biomes Weve Gone/tags.js: 2 change(s)
- mods/Building Gadgets/tags.js: 1 change(s)
- mods/Draconic Evolution/draconic_evo.js: 8 change(s)
- mods/EnderIO/sagMill.js: 2 change(s)
- mods/Entangled/Recipes.js: 4 change(s)
- mods/Eternal Starlight/Datapacks.js: 16 change(s)
- mods/Explorer's Compass/Recipes.js: 2 change(s)
- mods/ExtendedAE/InfinityCellRecipes.js: 38 change(s)
- mods/Hostile Neural Networks/Recipes.js: 1 change(s)
- mods/Immersive Engineering/Compatibility.js: 4 change(s)
- mods/Immersive Engineering/Crusher.js: 1 change(s)
- mods/Integrated Dynamics/Squeezer.js: 6 change(s)
- mods/Irons Spells Spellbooks/Recipes.js: 3 change(s)
- mods/Mekanism/Compatibility.js: 1 change(s)
- mods/Mekanism/Rebalance/Gear.js: 6 change(s)
- mods/Mekanism/Rebalance/Units.js: 6 change(s)
- mods/Mekanism/Recipes.js: 8 change(s)
- mods/Mekanism/ore_processing.js: 14 change(s)
- mods/Minecolonies/tags.js: 241 change(s)
- mods/Modern Industrialization/AE_Compat.js: 8 change(s)
- mods/Modern Industrialization/Aluminum.js: 6 change(s)
- mods/Modern Industrialization/Quarry.js: 6 change(s)
- mods/MysticalAgriculture/AwakenedEssenceCrafting.js: 3 change(s)
- mods/MysticalAgriculture/Compatibility.js: 2 change(s)
- mods/MysticalAgriculture/Crops.js: 1 change(s)
- mods/MysticalAgriculture/FusionCrafting.js: 3 change(s)
- mods/MysticalAgriculture/Recipes.js: 40 change(s)
- mods/MysticalAgriculture/Tags.js: 3 change(s)
- mods/Pams Harvestcraft/salt.js: 6 change(s)
- mods/Powah/Energizing.js: 2 change(s)
- mods/Productive Bees/Tags.js: 1 change(s)
- mods/Reliquary/Recipes.js: 2 change(s)
- mods/Silent Gear/Recipes.js: 86 change(s)
- mods/Theurgy/liquefaction.js: 3 change(s)
- mods/Time In A Bottle/Recipes.js: 2 change(s)
- mods/mekmm/recipes.js: 16 change(s)
- mods/modularbees/recipes.js: 9 change(s)

## Original recipes brought back
These items had their recipe removed and replaced with one that needs Allthemodium. The replacement is gone, so the normal recipe is back:
- mekanism:atomic_disassembler  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_helmet  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_bodyarmor  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_pants  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:mekasuit_boots  (mods/Mekanism/Rebalance/Gear.js)
- mekanism:module_excavation_escalation_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_silk_touch_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_fortune_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_gravitational_modulating_unit  (mods/Mekanism/Rebalance/Units.js)
- mekanism:module_magnetic_attraction_unit  (mods/Mekanism/Rebalance/Units.js)

## Datapack data (`data/`)
- Tags: entries for missing mods removed (246 entries in 41 files). Dungeons Arise structure tags become empty instead of failing, so those structures stay off exactly like before, just without the error spam.
- Removed `occultism/recipe/ritual/misc_miner_ancient_eldritch.json` (Occultism is gone).

## Not changed
client_scripts, startup_scripts, config: copied as-is.
