// Pantry categories with ingredients
export const PANTRY = {
  "Proteins": {
    icon: "🥩",
    items: [
      { id: "eggs", name: "Eggs", emoji: "🥚" },
      { id: "chicken", name: "Chicken", emoji: "🍗" },
      { id: "beef", name: "Beef", emoji: "🥩" },
      { id: "tofu", name: "Tofu", emoji: "⬜" },
      { id: "shrimp", name: "Shrimp", emoji: "🦐" },
      { id: "bacon", name: "Bacon", emoji: "🥓" },
    ],
  },
  "Veggies": {
    icon: "🥬",
    items: [
      { id: "onion", name: "Onion", emoji: "🧅" },
      { id: "garlic", name: "Garlic", emoji: "🧄" },
      { id: "tomato", name: "Tomato", emoji: "🍅" },
      { id: "potato", name: "Potato", emoji: "🥔" },
      { id: "bell-pepper", name: "Bell Pepper", emoji: "🫑" },
      { id: "carrot", name: "Carrot", emoji: "🥕" },
      { id: "spinach", name: "Spinach", emoji: "🥬" },
      { id: "mushroom", name: "Mushroom", emoji: "🍄" },
      { id: "broccoli", name: "Broccoli", emoji: "🥦" },
      { id: "ginger", name: "Ginger", emoji: "🫚" },
      { id: "lemon", name: "Lemon", emoji: "🍋" },
    ],
  },
  "Carbs": {
    icon: "🍚",
    items: [
      { id: "rice", name: "Rice", emoji: "🍚" },
      { id: "pasta", name: "Pasta", emoji: "🍝" },
      { id: "bread", name: "Bread", emoji: "🍞" },
      { id: "tortilla", name: "Tortilla", emoji: "🫓" },
      { id: "noodles", name: "Noodles", emoji: "🍜" },
      { id: "flour", name: "Flour", emoji: "🌾" },
    ],
  },
  "Dairy": {
    icon: "🧀",
    items: [
      { id: "butter", name: "Butter", emoji: "🧈" },
      { id: "milk", name: "Milk", emoji: "🥛" },
      { id: "cheese", name: "Cheese", emoji: "🧀" },
      { id: "yogurt", name: "Yogurt", emoji: "🥛" },
      { id: "cream", name: "Cream", emoji: "🥛" },
    ],
  },
  "Pantry Staples": {
    icon: "🧂",
    items: [
      { id: "salt", name: "Salt", emoji: "🧂", staple: true },
      { id: "pepper", name: "Pepper", emoji: "⚫", staple: true },
      { id: "olive-oil", name: "Olive Oil", emoji: "🫒", staple: true },
      { id: "soy-sauce", name: "Soy Sauce", emoji: "🥢" },
      { id: "honey", name: "Honey", emoji: "🍯" },
      { id: "chili-flakes", name: "Chili Flakes", emoji: "🌶️" },
      { id: "vinegar", name: "Vinegar", emoji: "🧪" },
      { id: "sugar", name: "Sugar", emoji: "🍬", staple: true },
    ],
  },
  "Extras": {
    icon: "🌿",
    items: [
      { id: "basil", name: "Basil", emoji: "🌿" },
      { id: "cilantro", name: "Cilantro", emoji: "🌿" },
      { id: "parmesan", name: "Parmesan", emoji: "🧀" },
      { id: "lime", name: "Lime", emoji: "🟢" },
      { id: "scallion", name: "Scallion", emoji: "🌱" },
    ],
  },
};

// Recipe database
export const RECIPES = [
  {
    id: "carbonara",
    name: "Spaghetti Carbonara",
    emoji: "🍝",
    time: 20,
    difficulty: "Easy",
    cuisine: "Italian",
    serves: 2,
    ingredients: ["pasta", "eggs", "bacon", "parmesan", "pepper", "salt"],
    optional: ["garlic"],
    description: "Silky pasta with crispy bacon and a luscious egg-cheese sauce. Roman classic.",
    steps: [
      "Boil pasta in salted water until al dente.",
      "Crisp bacon in a pan until golden. Remove from heat.",
      "Whisk eggs with grated parmesan and black pepper.",
      "Drain pasta (reserve a cup of water). Add hot pasta to bacon pan.",
      "Off-heat, mix in egg mixture, tossing quickly. Add pasta water to loosen.",
      "Serve with extra parmesan and cracked pepper."
    ],
    tip: "Take pan OFF heat before adding eggs or they'll scramble!"
  },
  {
    id: "fried-rice",
    name: "Egg Fried Rice",
    emoji: "🍳",
    time: 15,
    difficulty: "Easy",
    cuisine: "Chinese",
    serves: 2,
    ingredients: ["rice", "eggs", "soy-sauce", "garlic", "scallion", "olive-oil"],
    optional: ["bell-pepper", "carrot", "ginger"],
    description: "Quick, restaurant-style fried rice. Best with day-old rice.",
    steps: [
      "Heat oil in a wok or large pan over high heat.",
      "Scramble eggs lightly, set aside.",
      "Add minced garlic and any vegetables, stir-fry for 1 minute.",
      "Add cold rice, breaking up clumps. Stir-fry until heated through.",
      "Add soy sauce and the eggs. Toss to combine.",
      "Top with sliced scallions and serve hot."
    ],
    tip: "Use cold day-old rice — fresh rice gets mushy!"
  },
  {
    id: "omelette",
    name: "Fluffy Omelette",
    emoji: "🍳",
    time: 8,
    difficulty: "Easy",
    cuisine: "French",
    serves: 1,
    ingredients: ["eggs", "butter", "salt", "pepper"],
    optional: ["cheese", "mushroom", "spinach"],
    description: "A perfect French-style omelette: tender, pale yellow, barely set.",
    steps: [
      "Whisk 3 eggs with a pinch of salt until uniform.",
      "Melt butter in a non-stick pan over medium heat.",
      "Pour eggs in, gently stir with a fork while shaking the pan.",
      "Stop stirring when the bottom sets but the top is still wet.",
      "Add fillings if using, fold the omelette in thirds.",
      "Slide onto plate, season with pepper."
    ],
    tip: "Lower heat than you'd think. Take it off slightly underdone."
  },
  {
    id: "garlic-bread",
    name: "Garlic Bread",
    emoji: "🍞",
    time: 12,
    difficulty: "Easy",
    cuisine: "Italian",
    serves: 4,
    ingredients: ["bread", "garlic", "butter", "salt"],
    optional: ["parmesan", "basil"],
    description: "Crispy, buttery, garlicky bread. Dangerous to make — you'll eat all of it.",
    steps: [
      "Preheat oven to 200°C (400°F).",
      "Mince garlic and mix with softened butter and a pinch of salt.",
      "Slice bread and spread garlic butter on each piece.",
      "Bake on a sheet for 8-10 minutes until golden.",
      "Top with parmesan or chopped basil if you have it.",
      "Serve immediately while crispy."
    ],
    tip: "Use real butter, not margarine. Makes all the difference."
  },
  {
    id: "tomato-pasta",
    name: "Tomato Garlic Pasta",
    emoji: "🍝",
    time: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    serves: 2,
    ingredients: ["pasta", "tomato", "garlic", "olive-oil", "salt"],
    optional: ["basil", "parmesan", "chili-flakes", "onion"],
    description: "Simple Italian pasta sauce: just tomatoes, garlic, and good olive oil.",
    steps: [
      "Bring a large pot of salted water to boil. Add pasta.",
      "Heat olive oil in a pan, gently sauté sliced garlic until fragrant.",
      "Add chopped tomatoes, salt, and a pinch of chili flakes.",
      "Simmer for 10 minutes, mashing tomatoes with a spoon.",
      "Drain pasta, toss with sauce. Add a splash of pasta water.",
      "Finish with torn basil and grated parmesan."
    ],
    tip: "Don't let garlic brown — it gets bitter. Keep heat low."
  },
  {
    id: "chicken-stirfry",
    name: "Chicken Stir-Fry",
    emoji: "🥘",
    time: 25,
    difficulty: "Medium",
    cuisine: "Chinese",
    serves: 2,
    ingredients: ["chicken", "soy-sauce", "garlic", "ginger", "olive-oil"],
    optional: ["bell-pepper", "broccoli", "carrot", "rice", "scallion"],
    description: "Tender chicken with crunchy veggies in a savory sauce. Done in 20 minutes.",
    steps: [
      "Cut chicken into bite-sized pieces. Season with soy sauce.",
      "Heat oil in a wok over high heat until smoking.",
      "Add chicken, stir-fry for 4 minutes until just cooked.",
      "Add minced garlic and ginger, stir for 30 seconds.",
      "Toss in vegetables, stir-fry until crisp-tender.",
      "Add extra soy sauce to taste. Serve over rice."
    ],
    tip: "High heat is key. The wok should be smoking hot."
  },
  {
    id: "mashed-potato",
    name: "Creamy Mashed Potato",
    emoji: "🥔",
    time: 30,
    difficulty: "Easy",
    cuisine: "Comfort",
    serves: 4,
    ingredients: ["potato", "butter", "milk", "salt", "pepper"],
    optional: ["garlic", "cream"],
    description: "Pillowy, buttery mashed potatoes. The ultimate comfort side.",
    steps: [
      "Peel and cube potatoes. Put in cold salted water and bring to boil.",
      "Simmer for 18 minutes until fork-tender.",
      "Drain well and let steam off for 2 minutes.",
      "Warm milk and butter together (don't boil).",
      "Mash potatoes, then fold in warm milk-butter mixture.",
      "Season generously with salt and pepper."
    ],
    tip: "Warm the dairy first. Cold dairy = gluey potatoes."
  },
  {
    id: "tofu-bowl",
    name: "Crispy Tofu Bowl",
    emoji: "🥣",
    time: 25,
    difficulty: "Medium",
    cuisine: "Asian",
    serves: 2,
    ingredients: ["tofu", "rice", "soy-sauce", "garlic", "olive-oil"],
    optional: ["honey", "scallion", "ginger", "chili-flakes"],
    description: "Golden crispy tofu over rice with a sweet-savory glaze.",
    steps: [
      "Press tofu for 15 minutes, then cube it.",
      "Toss tofu in cornstarch (or flour) and a pinch of salt.",
      "Pan-fry in oil over medium-high until golden on all sides.",
      "Mix soy sauce, honey, minced garlic, and chili flakes.",
      "Pour sauce over tofu, toss for 1 minute to glaze.",
      "Serve over rice, topped with scallions."
    ],
    tip: "Pressing tofu = crispier tofu. Don't skip it."
  },
  {
    id: "shrimp-pasta",
    name: "Garlic Butter Shrimp Pasta",
    emoji: "🍤",
    time: 20,
    difficulty: "Medium",
    cuisine: "Italian",
    serves: 2,
    ingredients: ["shrimp", "pasta", "garlic", "butter", "olive-oil", "lemon"],
    optional: ["parsley", "chili-flakes", "parmesan"],
    description: "Quick scampi-style pasta with buttery, garlicky shrimp.",
    steps: [
      "Boil pasta in salted water until al dente.",
      "Meanwhile, melt butter with olive oil in a large pan.",
      "Add sliced garlic, sauté 30 seconds until fragrant.",
      "Add shrimp, cook 2 minutes per side until pink.",
      "Squeeze in lemon juice, add a pinch of chili flakes.",
      "Toss in drained pasta with a splash of pasta water."
    ],
    tip: "Don't overcook shrimp — they turn rubbery fast."
  },
  {
    id: "veggie-soup",
    name: "Hearty Vegetable Soup",
    emoji: "🍲",
    time: 35,
    difficulty: "Easy",
    cuisine: "Comfort",
    serves: 4,
    ingredients: ["onion", "carrot", "potato", "garlic", "olive-oil", "salt"],
    optional: ["tomato", "spinach", "pasta", "pepper"],
    description: "Warming, brothy soup with chunky vegetables. Great for cold days.",
    steps: [
      "Chop all vegetables into bite-sized pieces.",
      "Heat olive oil in a large pot, sauté onion and garlic until soft.",
      "Add carrots and potatoes, cook for 3 minutes.",
      "Pour in 6 cups water (or stock), bring to a simmer.",
      "Cook 20 minutes until vegetables are tender.",
      "Season with salt and pepper. Add spinach in the last minute."
    ],
    tip: "Toast the veggies in oil first for deeper flavor."
  },
  {
    id: "quesadilla",
    name: "Cheesy Quesadilla",
    emoji: "🫓",
    time: 10,
    difficulty: "Easy",
    cuisine: "Mexican",
    serves: 1,
    ingredients: ["tortilla", "cheese", "butter"],
    optional: ["chicken", "bell-pepper", "onion", "cilantro"],
    description: "Crispy golden tortilla with molten cheese. The 10-minute miracle.",
    steps: [
      "Heat a dry pan over medium heat.",
      "Place a tortilla in the pan, sprinkle cheese over half.",
      "Add any fillings on top of the cheese.",
      "Fold the tortilla in half. Cook 2 minutes until golden.",
      "Flip carefully, cook another 2 minutes.",
      "Slice into wedges. Serve with salsa if you have it."
    ],
    tip: "Low and slow gets that perfect crispy outside without burning."
  },
  {
    id: "french-toast",
    name: "French Toast",
    emoji: "🍞",
    time: 15,
    difficulty: "Easy",
    cuisine: "Breakfast",
    serves: 2,
    ingredients: ["bread", "eggs", "milk", "butter", "sugar"],
    optional: ["honey", "cream"],
    description: "Custard-soaked bread, fried golden in butter. Brunch perfection.",
    steps: [
      "Whisk eggs, milk, and a pinch of sugar in a shallow dish.",
      "Dip bread slices in, soak for 10 seconds per side.",
      "Melt butter in a non-stick pan over medium heat.",
      "Cook bread for 2-3 minutes per side until golden.",
      "Serve warm with honey or maple syrup.",
      "Best with thick slices of slightly stale bread."
    ],
    tip: "Day-old bread soaks up the custard better than fresh."
  },
];
