// All recipe data lives here. To add a recipe, append an object to this array.
//
// Fields:
//   id           unique, URL-safe (used in recipe.html?id=...)
//   title        display name
//   description  optional one-liner
//   protein      optional main protein: "beef", "pork", "chicken", "fish", ...
//   diet         optional: ["vegan"], ["vegetarian"], ...
//   seasons      optional, when ingredients are freshest: "spring", "summer", "autumn", "winter"
//   tags         free-form labels: "pasta", "quick", "soup", ...
//   aiLabels     labels above (protein, diet, seasons, tags) that the AI added itself,
//                i.e. not stated on the source. Shown with a different style.
//   source       optional { name: "Site name", url: "https://..." }
//   cookTimeMin  total time in minutes
//   servings     number of portions
//   image        optional path, e.g. "images/carbonara.jpg"
//   ingredients  list of strings
//   steps        list of strings

window.RECIPES = [
  {
    id: "carbonara",
    title: "Spaghetti Carbonara",
    description: "Creamy Roman pasta made with egg instead of cream.",
    protein: "pork",
    diet: [],
    seasons: ["autumn", "winter"],
    aiLabels: ["autumn", "winter"],
    tags: ["pasta", "quick"],
    cookTimeMin: 25,
    servings: 4,
    ingredients: [
      "400 g spaghetti",
      "150 g guanciale or pancetta",
      "4 egg yolks + 1 whole egg",
      "60 g pecorino romano, grated",
      "Black pepper",
    ],
    steps: [
      "Boil the spaghetti in salted water until al dente.",
      "Fry the guanciale in a dry pan until crisp.",
      "Whisk eggs, pecorino and plenty of black pepper.",
      "Take the pan off the heat, add pasta and a splash of pasta water, then stir in the egg mix quickly until creamy.",
    ],
  },
  {
    id: "chicken-curry",
    title: "Chicken Curry",
    description: "Mild weeknight curry with coconut milk.",
    protein: "chicken",
    diet: [],
    seasons: ["autumn", "winter"],
    aiLabels: ["autumn", "winter"],
    tags: ["curry", "rice"],
    cookTimeMin: 40,
    servings: 4,
    ingredients: [
      "600 g chicken thighs, diced",
      "1 onion, chopped",
      "2 cloves garlic",
      "1 tbsp fresh ginger, grated",
      "2 tbsp curry paste",
      "400 ml coconut milk",
      "Rice, to serve",
    ],
    steps: [
      "Fry onion until soft, then add garlic, ginger and curry paste for 1 minute.",
      "Add chicken and brown on all sides.",
      "Pour in coconut milk and simmer for 20 minutes.",
      "Serve with rice.",
    ],
  },
  {
    id: "red-lentil-soup",
    title: "Red Lentil Soup",
    description: "Cheap, filling and ready in half an hour.",
    diet: ["vegan", "vegetarian"],
    seasons: ["autumn", "winter"],
    aiLabels: ["autumn", "winter"],
    tags: ["soup", "quick"],
    cookTimeMin: 30,
    servings: 4,
    ingredients: [
      "300 g red lentils, rinsed",
      "1 onion, chopped",
      "2 carrots, diced",
      "1 tsp cumin",
      "1 can chopped tomatoes",
      "1 l vegetable stock",
      "Juice of 1 lemon",
    ],
    steps: [
      "Soften onion and carrot in a little oil, then add cumin.",
      "Add lentils, tomatoes and stock. Simmer 20 minutes.",
      "Blend until smooth and finish with lemon juice.",
    ],
  },
  {
    id: "oven-salmon",
    title: "Oven-Baked Salmon with Potatoes",
    protein: "fish",
    diet: [],
    seasons: ["spring", "summer"],
    aiLabels: ["spring", "summer"],
    tags: ["oven", "one-tray"],
    cookTimeMin: 45,
    servings: 2,
    ingredients: [
      "2 salmon fillets",
      "500 g small potatoes, halved",
      "1 lemon",
      "Fresh dill",
      "Olive oil, salt, pepper",
    ],
    steps: [
      "Heat the oven to 200°C. Toss potatoes in oil and salt, roast 25 minutes.",
      "Add salmon to the tray, top with lemon slices, roast 12–15 minutes more.",
      "Finish with fresh dill.",
    ],
  },
  {
    id: "bean-tacos",
    title: "Black Bean Tacos",
    diet: ["vegetarian"],
    seasons: ["summer"],
    aiLabels: ["summer"],
    tags: ["tacos", "quick"],
    cookTimeMin: 20,
    servings: 4,
    ingredients: [
      "2 cans black beans, drained",
      "1 tsp smoked paprika",
      "1 tsp cumin",
      "8 small tortillas",
      "1 avocado",
      "Feta, lime and coriander to serve",
    ],
    steps: [
      "Warm beans with spices and a splash of water, mash lightly.",
      "Heat tortillas in a dry pan.",
      "Fill with beans, avocado, feta, coriander and a squeeze of lime.",
    ],
  },
  {
    id: "kalops",
    title: "Kalops",
    description: "Swedish beef stew with allspice and bay leaf.",
    protein: "beef",
    diet: [],
    seasons: ["autumn", "winter"],
    tags: ["stew", "swedish"],
    aiLabels: ["autumn", "winter"],
    cookTimeMin: 150,
    servings: 6,
    ingredients: [
      "1 kg beef chuck, in large cubes",
      "2 onions, sliced",
      "2 carrots, sliced",
      "10 whole allspice",
      "2 bay leaves",
      "2 tbsp flour",
      "600 ml water or beef stock",
      "Butter, salt, pepper",
      "Boiled potatoes and pickled beetroot, to serve",
    ],
    steps: [
      "Brown the beef in butter in batches. Season with salt and pepper.",
      "Put the meat in a pot, sprinkle over the flour and stir.",
      "Add onion, carrot, allspice, bay leaves and the water.",
      "Cover and simmer gently for about 2 hours until tender.",
      "Serve with boiled potatoes and pickled beetroot.",
    ],
  },
];
