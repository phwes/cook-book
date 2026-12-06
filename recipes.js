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
//   stepsAreAiSummary optional boolean identifying summarized instructions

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
    stepsAreAiSummary: true,
    stepSections: [
      {
        title: "Golden rice",
        steps: [
          "If using spaghetti, break it into pieces about 1 cm long; fideo or orzo can be used as-is. Over medium heat, melt the butter in a pot with a tight-fitting lid. Add the pasta and toast for 3–5 minutes, stirring often, until it begins to puff and brown.",
          "Stir in the dry rice, garlic powder, onion powder, salt, and optional turmeric. Toast for another 1–2 minutes, stirring to prevent scorching.",
          "Add 560 ml liquid in total: 480 ml broth and 80 ml water, or use broth for all of it. Bring to a full rolling boil and keep it there for 60–90 seconds. Cover tightly, lower the heat, and simmer for 18 minutes.",
          "Turn off the heat and leave covered for 10 minutes. Fluff the rice, taste, and adjust the seasoning. Add a little MSG if desired.",
        ],
      },
      {
        title: "Chile-lime chicken",
        steps: [
          "While the rice cooks, heat the oven to 205°C. Mix the oil, lime juice, garlic powder, onion powder, chili powder, paprika, oregano, and salt. Coat the chicken evenly.",
          "Lightly oil a sheet pan and arrange the thighs smooth-side down. Roast for 20–25 minutes, until cooked through.",
          "After removing the pan from the oven, pour 60 ml water around the chicken and leave it for about 5 minutes to loosen the browned juices. Chop or shred the chicken into bite-sized pieces and toss it with the juices on the pan.",
        ],
      },
      {
        title: "Broccolini",
        steps: [
          "Cut the tops into florets and slice the stems diagonally into thin pieces. Put them in a microwave-safe bowl with 30 ml water and cover with a plate.",
          "Microwave for 90–120 seconds. Drain, then season with lemon juice, salt, and pepper.",
        ],
      },
      {
        title: "Meal prep",
        steps: ["Divide the chicken, rice, and broccolini evenly into five portions. Refrigerate and use within five days."],
      },
    ],
  },
];
