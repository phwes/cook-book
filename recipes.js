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
//   ingredients  optional flat list of strings
//   steps        optional flat list of strings
//   ingredientSections optional [{ title, ingredients: [strings] }]
//   stepSections      optional [{ title, steps: [strings] }]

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
    ingredientSections: [
      {
        title: "Chicken",
        ingredients: [
          "908 g boneless, skinless chicken thighs",
          "1.5 tbsp oil",
          "2 tbsp lime juice",
          "1 tsp garlic powder",
          "1 tsp onion powder",
          "1 tsp chili powder",
          "1 tsp paprika",
          "1 g oregano",
          "Salt, as needed",
          "60 ml water for the pan",
        ],
      },
      {
        title: "Golden rice",
        ingredients: [
          "2 tbsp butter",
          "100 g fideo, orzo, or broken spaghetti",
          "180 g dry rice",
          "1 tsp garlic powder",
          "1 tsp onion powder",
          "0.5 tsp salt",
          "0.25 tsp turmeric (optional)",
          "480 ml broth",
          "80 ml water",
          "MSG (optional)",
        ],
      },
      {
        title: "Broccolini",
        ingredients: [
          "227 g baby broccoli",
          "2 tsp lemon juice",
          "2 tbsp water",
          "Salt and pepper to taste",
        ],
      },
    ],
    stepSections: [
      {
        title: "Golden rice",
        steps: [
          "Melt the butter in a lidded pot. Brown the small pasta pieces, then stir in the rice, garlic powder, onion powder, salt, and optional turmeric.",
          "Add the broth and water. Bring to a rolling boil, cover, and simmer on low for 18 minutes. Remove from the heat and rest covered for 10 minutes, then fluff and season to taste.",
        ],
      },
      {
        title: "Chile-lime chicken",
        steps: [
          "Heat the oven to 205°C. Mix the oil, lime juice, garlic powder, onion powder, chili powder, paprika, and oregano; coat the chicken and roast on a sheet pan for 20–25 minutes, until cooked through.",
          "Pour the measured water onto the hot pan to loosen the browned juices. Chop or shred the chicken and toss it with the pan juices.",
        ],
      },
      {
        title: "Broccolini",
        steps: [
          "Cover the broccolini with water in a microwave-safe bowl and steam for 1.5–2 minutes. Drain, then season with lemon juice, salt, and pepper.",
        ],
      },
      {
        title: "Meal prep",
        steps: ["Divide the chicken, rice, and broccolini into five portions."],
      },
    ],
  },
];
