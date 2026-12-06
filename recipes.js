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

window.RECIPES = [];
