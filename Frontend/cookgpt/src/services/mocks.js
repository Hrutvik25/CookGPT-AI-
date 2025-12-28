/**
 * Mock data for CookGPT recipe generation
 * Two different mock responses to demonstrate UI variations
 */

export const MOCK_RECIPES = {
  nonVegan: {
    title: "Garlic Lemon Chicken with Tomatoes",
    servings: 2,
    cookTime: "25 minutes",
    ingredients: [
      { name: "chicken breast", qty: "200 g", notes: "" },
      { name: "olive oil", qty: "1 tbsp", notes: "" },
      { name: "onion", qty: "1 medium", notes: "chopped" },
      { name: "garlic", qty: "2 cloves", notes: "minced" },
      { name: "chopped tomatoes", qty: "1 cup", notes: "" },
      { name: "lemon juice", qty: "2 tbsp", notes: "fresh" },
      { name: "dried oregano", qty: "1 tsp", notes: "" },
      { name: "salt", qty: "to taste", notes: "" },
      { name: "black pepper", qty: "1/2 tsp", notes: "freshly ground" },
    ],
    steps: [
      "Pat chicken dry with paper towels and season generously with salt and pepper on both sides.",
      "Heat olive oil in a large skillet over medium-high heat until shimmering, about 2 minutes.",
      "Sear chicken breasts for 4-5 minutes per side until golden brown and cooked through (internal temperature 165°F/74°C). Remove and set aside.",
      "In the same skillet, sauté chopped onion until translucent, about 3 minutes. Add minced garlic and cook for 30 seconds until fragrant.",
      "Add chopped tomatoes, lemon juice, and oregano. Simmer for 5 minutes, stirring occasionally, until sauce thickens slightly.",
      "Return chicken to the skillet, spoon sauce over the top, and cook for 2 more minutes to meld flavors.",
      "Remove from heat, let rest for 5 minutes, then slice and serve with sauce spooned over the top. Garnish with fresh herbs if desired.",
    ],
    alternatives: {
      vegan: [
        "Replace chicken with 200g firm tofu (pressed and cubed)",
        "Use 150g oyster mushrooms for a meaty texture",
      ],
      healthier: [
        "Use cooking spray instead of olive oil to reduce calories",
        "Increase vegetables by adding bell peppers and zucchini",
        "Reduce salt and use herbs for flavoring",
      ],
    },
    nutrition: {
      total: {
        calories: 740,
        protein_g: 68,
        carbs_g: 12,
        fat_g: 42,
      },
      perServing: {
        calories: 370,
        protein_g: 34,
        carbs_g: 6,
        fat_g: 21,
      },
      perIngredient: [
        {
          name: "chicken breast",
          calories: 440,
          protein_g: 62,
          carbs_g: 0,
          fat_g: 18,
        },
        {
          name: "olive oil",
          calories: 119,
          protein_g: 0,
          carbs_g: 0,
          fat_g: 13.6,
        },
        {
          name: "onion",
          calories: 44,
          protein_g: 1.2,
          carbs_g: 10,
          fat_g: 0.1,
        },
        {
          name: "garlic",
          calories: 8,
          protein_g: 0.4,
          carbs_g: 1.8,
          fat_g: 0,
        },
        {
          name: "chopped tomatoes",
          calories: 32,
          protein_g: 1.6,
          carbs_g: 7,
          fat_g: 0.4,
        },
      ],
    },
  },

  vegan: {
    title: "Chickpea & Spinach Coconut Curry",
    servings: 2,
    cookTime: "30 minutes",
    ingredients: [
      { name: "canned chickpeas", qty: "400 g", notes: "drained and rinsed" },
      { name: "fresh spinach", qty: "150 g", notes: "" },
      { name: "coconut milk", qty: "200 ml", notes: "full-fat" },
      { name: "onion", qty: "1 large", notes: "finely chopped" },
      { name: "garam masala", qty: "1 tsp", notes: "" },
      { name: "ground turmeric", qty: "1/2 tsp", notes: "" },
      { name: "cumin seeds", qty: "1 tsp", notes: "" },
      { name: "ginger paste", qty: "1 tbsp", notes: "" },
      { name: "garlic paste", qty: "1 tbsp", notes: "" },
      { name: "vegetable oil", qty: "2 tbsp", notes: "" },
      { name: "salt", qty: "to taste", notes: "" },
    ],
    steps: [
      "Heat vegetable oil in a deep pan or wok over medium heat. Add cumin seeds and let them sizzle for 30 seconds.",
      "Add finely chopped onion and sauté until golden brown and translucent, about 5-7 minutes.",
      "Stir in ginger paste and garlic paste, cook for 1 minute until aromatic. Add turmeric and garam masala, toast spices for 30 seconds.",
      "Add drained chickpeas and stir well to coat with the spice mixture. Cook for 2-3 minutes.",
      "Pour in coconut milk, add salt to taste, and bring to a gentle simmer. Cook for 10 minutes, stirring occasionally, until sauce thickens.",
      "Add fresh spinach in batches, stirring until wilted and incorporated into the curry.",
      "Taste and adjust seasoning. Serve hot with steamed basmati rice, naan bread, or quinoa.",
    ],
    alternatives: {
      vegan: [],
      healthier: [
        "Use light coconut milk to reduce fat and calories by 40%",
        "Replace half the chickpeas with cubed sweet potato for more fiber",
        "Add extra vegetables like bell peppers and cauliflower",
      ],
    },
    nutrition: {
      total: {
        calories: 620,
        protein_g: 28,
        carbs_g: 60,
        fat_g: 24,
      },
      perServing: {
        calories: 310,
        protein_g: 14,
        carbs_g: 30,
        fat_g: 12,
      },
      perIngredient: [
        {
          name: "canned chickpeas",
          calories: 280,
          protein_g: 20,
          carbs_g: 44,
          fat_g: 4,
        },
        {
          name: "coconut milk",
          calories: 190,
          protein_g: 2,
          carbs_g: 6,
          fat_g: 18,
        },
        {
          name: "fresh spinach",
          calories: 34,
          protein_g: 4,
          carbs_g: 6,
          fat_g: 0.6,
        },
      ],
    },
  },

  complex: {
    title: "Mediterranean Quinoa Bowl with Roasted Vegetables",
    servings: 4,
    cookTime: "45 minutes",
    ingredients: [
      { name: "quinoa", qty: "200 g", notes: "uncooked" },
      { name: "cherry tomatoes", qty: "250 g", notes: "halved" },
      { name: "zucchini", qty: "2 medium", notes: "diced" },
      { name: "red bell pepper", qty: "1 large", notes: "chopped" },
      { name: "red onion", qty: "1 medium", notes: "sliced" },
      { name: "canned chickpeas", qty: "200 g", notes: "drained" },
      { name: "feta cheese", qty: "100 g", notes: "crumbled" },
      { name: "kalamata olives", qty: "60 g", notes: "pitted and halved" },
      { name: "olive oil", qty: "3 tbsp", notes: "extra virgin" },
      { name: "lemon juice", qty: "3 tbsp", notes: "fresh" },
      { name: "dried oregano", qty: "2 tsp", notes: "" },
      { name: "paprika", qty: "1 tsp", notes: "smoked" },
      { name: "fresh parsley", qty: "1/4 cup", notes: "chopped" },
      { name: "garlic", qty: "3 cloves", notes: "minced" },
      { name: "salt", qty: "1 tsp", notes: "" },
      { name: "black pepper", qty: "1/2 tsp", notes: "" },
    ],
    steps: [
      "Preheat oven to 400°F (200°C). Line a large baking sheet with parchment paper.",
      "Rinse quinoa thoroughly under cold water. Combine quinoa with 2 cups water and a pinch of salt in a pot. Bring to a boil, reduce heat, cover, and simmer for 15 minutes. Remove from heat and let stand 5 minutes, then fluff with a fork.",
      "While quinoa cooks, toss cherry tomatoes, zucchini, red bell pepper, red onion, and chickpeas with 2 tbsp olive oil, paprika, oregano, salt, and pepper in a large bowl.",
      "Spread vegetables in a single layer on the prepared baking sheet. Roast for 25-30 minutes, stirring halfway, until vegetables are tender and slightly caramelized.",
      "In a small bowl, whisk together remaining olive oil, lemon juice, minced garlic, and fresh parsley to make a dressing.",
      "In a large serving bowl, combine cooked quinoa with roasted vegetables. Drizzle with lemon-herb dressing and toss gently.",
      "Top with crumbled feta cheese and kalamata olives. Serve warm or at room temperature. Can be stored in the fridge for up to 3 days.",
    ],
    alternatives: {
      vegan: [
        "Replace feta cheese with cashew-based vegan feta or nutritional yeast",
        "Add 2 tbsp tahini to the dressing for creaminess",
      ],
      healthier: [
        "Reduce olive oil to 2 tbsp total and use cooking spray for roasting",
        "Omit feta cheese to reduce sodium and saturated fat",
        "Use brown rice instead of quinoa for a budget-friendly option",
      ],
    },
    nutrition: {
      total: {
        calories: 1420,
        protein_g: 52,
        carbs_g: 168,
        fat_g: 56,
      },
      perServing: {
        calories: 355,
        protein_g: 13,
        carbs_g: 42,
        fat_g: 14,
      },
      perIngredient: [],
    },
  },
};
