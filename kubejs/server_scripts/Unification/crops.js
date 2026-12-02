// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

ServerEvents.tags('item', allthemods => {
  let tags = [  'c:salad_ingredients', 'c:crops/asparagus', 'c:vegetables',  'c:salad_ingredients/asparagus', 'c:vegetables/asparagus', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:asparagus') })

  tags = [ 'c:egg', 'c:crops',  'c:vegetables', 'c:fruits', 'c:vegetables/avocado',   'c:egg/avocado', 'c:fruits/avocado', 'c:crops/avocado']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:avocado') })

  tags = ['c:vinegar_ingredients/barley',  'c:flour_plants', 'c:flour_plants/barley', 'c:grain/barley', 'c:crops/barley',  'c:grain', 'c:vinegar_ingredients', 'c:carbs/barley', 'c:carbs',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:barley') })

  tags = ['c:berries', 'c:berries/blackberry', 'c:fruits/blackberries', 'c:paper_plants',  'c:crops',  'c:crops/blackberry', 'c:fruits',  'c:paper_plants/blackberry', 'c:fruits/blackberry']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:blackberry') })

  tags = [ 'c:berries', 'c:fruits/blueberries',  'c:fruits', 'c:fruits/blueberry',  'c:crops', 'c:crops/blueberry', 'c:berries/blueberry']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:blueberry') })

  tags = [ 'c:salad_ingredients/broccoli',  'c:salad_ingredients', 'c:crops/broccoli', 'c:vegetables',  'c:vegetables/broccoli', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:broccoli') })

  tags = ['c:vegetables/cabbage',  'c:salad_ingredients/cabbage', 'c:leafyvegetables/cabbage',  'c:leafyvegetables', 'c:crops/cabbage', 'c:salad_ingredients',  'c:crops', 'c:vegetables']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:cabbage') })

  tags = [ 'c:vegetables/cauliflower',  'c:salad_ingredients', 'c:salad_ingredients/cauliflower', 'c:crops/cauliflower', 'c:vegetables',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:cauliflower') })

  tags = [ 'c:vegetables',  'c:vegetables/celery', 'c:crops',  'c:crops/celery']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:celery') })

  tags = [ 'c:fruits',  'c:vinegar_ingredients',  'c:vinegar_ingredients/cherry', 'c:fruits/cherry', 'c:crops', 'c:crops/cherry']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:cherries') })

  tags = ['c:protein/corn', 'c:carbs/corn',  'c:crops/corn', 'c:flour_plants', 'c:flour_plants/corn', 'c:protein',  'c:grain/corn', 'c:grain', 'c:carbs',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:corn') })

  tags = ['c:crops/eggplant',  'c:vegetables/eggplant', 'c:vegetables',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:eggplant') })

  tags = [ 'c:vegetables', 'c:rootvegetables/garlic',   'c:crops/garlic', 'c:crops', 'supplementaries:cookies', 'c:rootvegetables', 'c:vegetables/garlic']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:garlic_bulb') })

  tags = [ 'c:crops',  'c:crops/ginger']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:ginger_root') })

  tags = [ 'c:fruits', 'c:fruits/grapes', 'c:vinegar_ingredients/grape', 'c:vinegar_ingredients',  'c:crops/grape',  'c:fruits/grape', 'c:vinegar_ingredients/grapes', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:grapes') })

  // Can argue that green beans != beans, but good enough
  tags = [ 'c:grain/bean',  'c:grain',  'c:flour_plants/bean', 'supplementaries:cookies', 'c:crops/bean', 'c:crops', 'c:flour_plants']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:green_bean') })

  tags = [ 'c:peppers', 'c:peppers/bellpepper',  'c:crops/bellpepper', 'c:vegetables',  'c:vegetables/bellpepper', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:green_pepper') })

  tags = [ 'c:crops',  'c:citrusfruits', 'c:fruits', 'c:citrusfruits/lemon', 'c:vinegar_ingredients/lemon',  'c:fruits/lemon',  'c:vinegar_ingredients', 'c:crops/lemon']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:lemon') })

  tags = ['c:vegetables', 'c:leafyvegetables/lettuce',  'c:crops/lettuce',  'c:vegetables/lettuce', 'c:leafyvegetables', 'c:salad_ingredients',  'c:salad_ingredients/lettuce', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:lettuce') })

  tags = ['c:crops/lime', 'c:crops',  'c:vinegar_ingredients/lime',  'c:fruits', 'c:citrusfruits', 'c:fruits/lime',  'c:citrusfruits/lime',  'c:vinegar_ingredients']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:lime') })

  tags = ['c:vinegar_ingredients/oats',  'c:crops/oat',  'c:crops', 'c:carbs', 'c:flour_plants/oats', 'c:vinegar_ingredients', 'c:grain/oat', 'c:flour_plants/oat', 'c:carbs/oat', 'c:grain',  'c:seeds/oat', 'c:grain/oats', 'c:crops/oats', 'c:flour_plants', 'c:vinegar_ingredients/oat', 'c:carbs/oats']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:oats') })

  tags = ['c:rootvegetables/onion',  'c:rootvegetables',  'c:vegetables/onion', 'c:onions',  'c:crops/onion', 'c:onions/onion', 'c:crops', 'c:vegetables']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:onion') })

  tags = [ 'c:vinegar_ingredients/orange',   'c:fruits', 'c:fruits/orange',  'c:vinegar_ingredients', 'c:crops', 'c:crops/orange']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:orange') })

  tags = [ 'c:fruits/peach',  'c:fruits',  'c:vinegar_ingredients/peach',  'c:vinegar_ingredients', 'c:crops/peach', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:peach') })

  tags = ['c:fruits/pear',   'c:fruits',   'c:crops/pear', 'c:vinegar_ingredients', 'c:vinegar_ingredients/pear', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:pear') })

  tags = [ 'c:crops', 'c:vegetables/pea',  'c:salad_ingredients/peas', 'c:crops/pea', 'c:salad_ingredients/pea', 'c:salad_ingredients', 'c:flour_plants/peas', 'c:seeds/pea', 'c:flour_plants/pea', 'c:vegetables/peas', 'c:flour_plants', 'c:crops/peas',  'c:vegetables']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:peas') })

  tags = [ 'c:fruits', 'c:paper_plants/pineapple',  'c:crops/pineapple',  'c:fruits/pineapple', 'c:paper_plants', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:pineapple') })

  tags = [ 'c:fruits/plum',  'c:fruits',   'c:vinegar_ingredients', 'c:crops/plum', 'c:crops', 'c:vinegar_ingredients/plum']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:plum') })

  tags = [  'c:rootvegetables/radish', 'c:vegetables', 'c:crops/radish',  'c:vegetables/radish', 'c:crops', 'c:rootvegetables']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:radish') })

  tags = ['c:crops', 'c:vinegar_ingredients', 'c:fruits', 'c:berries/raspberry',  'c:vinegar_ingredients/raspberry',  'c:crops/raspberry', 'c:berries', 'c:paper_plants/raspberry', 'c:paper_plants', 'c:fruits/raspberries', 'c:vinegar_ingredients/raspberries',  'c:fruits/raspberry']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:raspberry') })

  tags = ['c:flour_plants', 'c:paper_plants', 'c:protein', 'c:crops/rice', 'c:paper_plants/rice', 'c:protein/rice', 'c:vinegar_ingredients/rice', 'c:carbs/rice', 'c:vinegar_ingredients', 'c:crops', 'c:flour_plants/rice',    'c:carbs', 'c:grain', 'c:grain/rice']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:rice') })

  tags = ['c:crops/rye', 'c:vinegar_ingredients/rye',  'c:flour_plants', 'c:grain/rye', 'c:carbs/rye',  'c:grain', 'c:vinegar_ingredients', 'c:flour_plants/rye', 'c:carbs',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:rye') })

  // Good enough match
  tags = ['c:vegetables/wintersquash', 'c:crops/wintersquash',  'c:vegetables',  'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:wintersquash') })

  tags = [ 'c:berries',  'c:fruits/strawberry', 'c:fruits', 'c:fruits/strawberries', 'c:crops/strawberry',  'c:berries/strawberry', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:strawberry') })

  tags = ['c:seeds/sweet_potato',  'c:rootvegetables/sweetpotato', 'c:vegetables', 'c:crops/sweetpotato', 'c:vegetables/sweet_potato',  'c:carbs', 'c:crops', 'c:vegetables/sweetpotato', 'c:protein/sweetpotato', 'c:crops/sweet_potato', 'c:rootvegetables/sweet_potato', 'c:rootvegetables',  'c:carbs/sweet_potato', 'c:protein', 'c:protein/sweet_potato', 'c:carbs/sweetpotato']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:sweet_potato') })

  tags = ['c:vegetables',  'c:vegetables/tomato', 'c:vinegar_ingredients/tomato',  'c:salad_ingredients', 'c:vinegar_ingredients', 'c:salad_ingredients/tomato',  'c:crops/tomato', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:tomato') })

  tags = [ 'c:rootvegetables/turnip', 'c:crops/turnip',  'c:vegetables',  'c:vegetables/turnip', 'c:crops', 'c:rootvegetables']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:turnip') })

  tags = [ 'c:crops/zucchini', 'c:vegetables/zucchini', 'c:salad_ingredients',  'c:vegetables',  'c:salad_ingredients/zucchini', 'c:crops']
  tags.forEach(tag => { allthemods.add(tag, 'herbsandharvest:zucchini') })

  // Not present in other mods
  const spices = ['herbsandharvest:turmeric_root', 'herbsandharvest:fresh_basil', 'herbsandharvest:fresh_bay_leaf', 'herbsandharvest:fresh_bay_leaf', 'herbsandharvest:fresh_chive', 'herbsandharvest:fresh_cilantro', 'herbsandharvest:fresh_dill', 'herbsandharvest:fresh_lemongrass', 'herbsandharvest:fresh_mint']
  spices.forEach(spice => { allthemods.add('c:spices', spice) })

  // Small tweaks
  allthemods.add('c:onions/onion', 'farmersdelight:onion')
  allthemods.add('c:onions', 'farmersdelight:onion')
})

ServerEvents.recipes(allthemods => {
  allthemods.remove([
    {
      id: 'merrymaking:poultry_dinner'
    },
    {
      id: 'merrymaking:latke'
    },
    {
      id: 'merrymaking:sweet_potato_pie'
    },
    {
      id: 'merrymaking:icing'
    },
    {
      id: 'merrymaking:ground_ginger'
    },
    {
      id: 'merrymaking:cookie_dough'
    },
    {
      id: 'merrymaking:gingerbread_dough'
    },
    {
      id: 'merrymaking:harvest_tray'
    }
  ])

  allthemods.shaped('merrymaking:stuffed_poultry_dinner', ['ABC', 'DEF'], {
    A: 'merrymaking:quartz_platter',
    B: '#c:vegetables/sweet_potato',
    C: '#c:grain/corn',
    D: 'minecraft:carrot',
    E: 'minecraft:potato',
    F: 'minecraft:beetroot'
  }).id('allthemods:merrymaking/poultry_dinner')

  allthemods.shapeless('merrymaking:latke', ['minecraft:potato', '#c:onions/onion', 'minecraft:egg', 'minecraft:wheat']).id('allthemods:merrymaking/latke')

  allthemods.shapeless('merrymaking:sweet_potato_pie', ['#c:milk', 'minecraft:wheat', 'minecraft:sugar', 'minecraft:egg', '#c:vegetables/sweet_potato']).id('allthemods:merrymaking/sweet_potato_pie')

  allthemods.shapeless('8x merrymaking:icing', ['minecraft:sugar', '#c:milk', 'minecraft:bowl']).id('allthemods:merrymaking/icing')

  //allthemods.shapeless('8x merrymaking:ground_ginger', ['#c:crops/ginger']).id('allthemods:merrymaking/ground_ginger')

  allthemods.shapeless('merrymaking:cookie_dough', ['#c:milk', 'minecraft:wheat', 'minecraft:sugar', 'minecraft:egg']).id('allthemods:merrymaking/cookie_dough')

  //allthemods.shapeless('merrymaking:gingerbread_dough', ['merrymaking:ground_ginger', '#c:milk', 'minecraft:wheat', 'minecraft:sugar', 'minecraft:egg']).id('allthemods:merrymaking/gingerbread_dough')

  allthemods.shapeless('merrymaking:harvest_tray', ['merrymaking:empty_tray', '#c:vegetables/sweet_potato', '#c:grain/corn', 'minecraft:carrot', 'minecraft:apple', 'minecraft:potato', 'minecraft:sweet_berries', 'minecraft:beetroot', 'minecraft:wheat']).id('allthemods:merrymaking/harvest_tray')

  // Saplings
  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

  void 0; /* [cleanup] mod not installed: allthemods.custom( { "type": "farmingforblockheads:market", "category": "farmingforblockhe */

})

// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
