// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.

// Standardizing salt use in some of Pam's recipes.

ServerEvents.recipes(allthemods => {
  
  ;void 0; /* [cleanup] mod not installed: ["pamhc2foodcore:friesitem", "pamhc2foodextended:gritsitem", "pamhc2foodextended:misopaste */
  
  // use to list recipe ids and avoid using resource intenside "input"
  // allthemods.forEachRecipe(
  //   { input: 'pamhc2foodcore:saltitem' }, recipe => {
  //     console.log("Salt recipe:" + recipe.getId())  
  //   }
  // )
});

ServerEvents.tags('item', event => {
  void 0; /* [cleanup] mod not installed: event.add('c:dusts/salt', 'pamhc2foodcore:saltitem') */
  void 0; /* [cleanup] mod not installed: event.add('c:dusts', 'pamhc2foodcore:saltitem') */
  void 0; /* [cleanup] mod not installed: event.add('c:raw_materials', 'pamhc2foodcore:saltitem') */
  void 0; /* [cleanup] mod not installed: event.add('minecolonies:reduceable_ingredient', 'pamhc2foodcore:saltitem') */
  void 0; /* [cleanup] mod not installed: event.add('supplementaries:hourglass_dusts', 'pamhc2foodcore:saltitem') */
})


// This File has been authored by AllTheMods Staff, or a Community contributor for use in AllTheMods - AllTheMods 10.
// As all AllTheMods packs are licensed under All Rights Reserved, this file is not allowed to be used in any public packs not released by the AllTheMods Team, without explicit permission.
