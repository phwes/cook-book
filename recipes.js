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
    id: "chile-lime-chicken-golden-rice",
    title: "Chile Lime Chicken with Golden Rice",
    description: "Lime-seasoned chicken with toasted rice pilaf and broccolini.",
    protein: "chicken",
    diet: [],
    seasons: [],
    tags: ["meal prep"],
    cookTimeMin: 65,
    servings: 5,
    source: {
      name: "The Meal Prep Manual",
      url: "https://mealprepmanual.com/chile-lime-chicken-with-golden-rice/",
    },
    ingredients: [
      "Chicken: 908 g boneless, skinless chicken thighs",
      "Chicken: 1.5 tbsp oil",
      "Chicken: 2 tbsp lime juice",
      "Chicken: 1 tsp garlic powder",
      "Chicken: 1 tsp onion powder",
      "Chicken: 1 tsp chili powder",
      "Chicken: 1 tsp paprika",
      "Chicken: 1 g oregano",
      "Chicken: salt, as needed",
      "Chicken: 60 ml water for the pan",
      "Rice: 2 tbsp butter",
      "Rice: 100 g fideo, orzo, or broken spaghetti",
      "Rice: 180 g dry rice",
      "Rice: 1 tsp garlic powder",
      "Rice: 1 tsp onion powder",
      "Rice: 0.5 tsp salt",
      "Rice: 0.25 tsp turmeric (optional)",
      "Rice: 480 ml broth",
      "Rice: 80 ml water",
      "Rice: MSG (optional)",
      "Broccolini: 227 g baby broccoli",
      "Broccolini: 2 tsp lemon juice",
      "Broccolini: 2 tbsp water",
      "Broccolini: salt and pepper to taste",
    ],
    steps: [
      "Melt the butter in a lidded pot. Brown the small pasta pieces, then stir in the rice, garlic powder, onion powder, salt, and optional turmeric.",
      "Add the broth and water. Bring to a rolling boil, cover, and simmer on low for 18 minutes. Remove from the heat and rest covered for 10 minutes, then fluff and season to taste.",
      "Heat the oven to 205°C. Mix the oil, lime juice, garlic powder, onion powder, chili powder, paprika, and oregano; coat the chicken and roast on a sheet pan for 20–25 minutes, until cooked through.",
      "Pour the measured water onto the hot pan to loosen the browned juices. Chop or shred the chicken and toss it with the pan juices.",
      "Cover the broccolini with water in a microwave-safe bowl and steam for 1.5–2 minutes. Drain, then season with lemon juice, salt, and pepper.",
      "Divide the chicken, rice, and broccolini into five portions.",
    ],
  },
];
