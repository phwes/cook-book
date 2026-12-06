# Cookbook

Static recipe site for GitHub Pages. Plain HTML, CSS and JS, no build step.

## Structure

- `recipes.js`: all recipe data
- `index.html`: three views, "All recipes" (default, `#recipes`), "Seasonal menu" (`#seasonal`) and "Weekly menu" (`#week`)
- `recipe.html`: single template, renders `recipe.html?id=<id>`
- `app.js`: rendering, filtering, week plan
- `style.css`: styling (light and dark mode)

## Add a recipe

Append an object to `window.RECIPES` in `recipes.js`. The field list is at the top of that file. The `id` must be unique.

## Label trust

- Labels come from `protein`, `diet`, `seasons` and `tags`.
- Labels stated on the source have a solid border.
- Labels the AI added itself must also be listed in `aiLabels`. They show with a dashed border.
- Set `source: { name, url }` so readers can check the original.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server
```

## Week plan

- Recipes are shuffled with the ISO week number as the seed.
- Everyone sees the same plan all week, and it changes on Monday.
- Adding a recipe can reshuffle the current week.

## Deploy

1. Push to a public GitHub repo.
2. Go to **Settings → Pages**, set the source to "Deploy from a branch", choose `main` and `/ (root)`.
3. The site appears at `https://<username>.github.io/<repo>/`.

## Images

- Put the photo in `images/` and set `image: "images/<id>.jpg"` on the recipe.
- Landscape works best: cards crop to 16:9, the recipe page to a 21:9 banner. Keep the dish centred.
- Keep files around 1200 px wide and under ~300 KB so the page loads fast.
- Recipes without an image show a placeholder.

## Seasonal menu

- Set `seasons` on a recipe, e.g. `seasons: ["autumn", "winter"]`.
- Seasons follow the Northern Hemisphere: Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter.
- Recipes without `seasons` don't appear in the seasonal menu.
