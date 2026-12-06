const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SEASONS = ["spring", "summer", "autumn", "winter"];
const VIEW_TITLES = { recipes: "All recipes", seasonal: "Seasonal menu", week: "Weekly menu" };
const VIEWS = Object.keys(VIEW_TITLES);

// Northern hemisphere: Mar–May spring, Jun–Aug summer, Sep–Nov autumn, Dec–Feb winter.
function currentSeason(date = new Date()) {
  return SEASONS[Math.floor(((date.getMonth() + 10) % 12) / 3)];
}

function capitalize(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function escapeHtml(value) {
  const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  return String(value).replace(/[&<>"']/g, (c) => map[c]);
}

function labelsOf(recipe) {
  return [recipe.protein, ...(recipe.diet || []), ...(recipe.seasons || []), ...(recipe.tags || [])].filter(Boolean);
}

function formatTime(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
}

// `from` lets the recipe page link back to the view the user came from.
function recipeUrl(recipe, from = "recipes") {
  return `recipe.html?id=${encodeURIComponent(recipe.id)}&from=${from}`;
}

// Falls back to a placeholder so cards keep the same height without a photo.
function recipeImage(recipe, className) {
  if (recipe.image) {
    return `<img class="${className}" src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.title)}" loading="lazy">`;
  }
  return `<div class="${className} placeholder" aria-hidden="true">${escapeHtml(recipe.title.charAt(0))}</div>`;
}

function recipeCard(r, from) {
  return `
    <li>
      <a class="card" href="${recipeUrl(r, from)}">
        ${recipeImage(r, "thumb")}
        <div class="card-body">
          <h3>${escapeHtml(r.title)}</h3>
          <p class="muted">${formatTime(r.cookTimeMin)} · ${r.servings} servings</p>
          ${chips(r)}
        </div>
      </a>
    </li>`;
}

function recipeIngredients(recipe) {
  if (recipe.ingredientSections) {
    return recipe.ingredientSections.flatMap((section) => section.ingredients);
  }
  return recipe.ingredients || [];
}

function renderIngredientContent(recipe) {
  if (!recipe.ingredientSections) {
    return `<ul class="ingredients">${(recipe.ingredients || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>`;
  }
  return recipe.ingredientSections
    .map(
      (section) => `
        <div class="recipe-section">
          <h3>${escapeHtml(section.title)}</h3>
          <ul class="ingredients">${section.ingredients.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
        </div>`
    )
    .join("");
}

function renderStepContent(recipe) {
  if (!recipe.stepSections) {
    return `<ol class="steps">${(recipe.steps || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>`;
  }
  return recipe.stepSections
    .map(
      (section) => `
        <div class="recipe-section">
          <h3>${escapeHtml(section.title)}</h3>
          <ol class="steps">${section.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol>
        </div>`
    )
    .join("");
}

function renderInstructions(recipe) {
  if (!recipe.stepsAreAiSummary) return renderStepContent(recipe);
  const originalLink = sourceLink(recipe.source);
  if (!originalLink) {
    return `<p class="muted">AI summary of the source instructions.</p>${renderStepContent(recipe)}`;
  }
  return `
    <button class="instructions-toggle" type="button" aria-pressed="false" aria-controls="instruction-summary original-instructions">
      Show original instructions
    </button>
    <div class="instructions-view" id="instruction-summary">
      <p class="muted">AI summary of the source instructions.</p>
      ${renderStepContent(recipe)}
    </div>
    <div class="instructions-view instructions-source" id="original-instructions" hidden>
      <p>The publisher's original directions are available on their site:</p>
      ${originalLink}
    </div>`;
}

// AI-added labels get a distinct style so readers know how far to trust them.
function chips(recipe) {
  const ai = new Set(recipe.aiLabels || []);
  const html = labelsOf(recipe)
    .map((l) =>
      ai.has(l)
        ? `<span class="chip chip-ai" title="Added by AI, not from the source">${escapeHtml(l)}</span>`
        : `<span class="chip" title="From the source">${escapeHtml(l)}</span>`
    )
    .join("");
  return `<div class="chips">${html}</div>`;
}

// Only allow http(s) so a bad import can't inject a javascript: link.
function sourceLink(source) {
  if (!source || !/^https?:\/\//i.test(source.url || "")) return "";
  const name = source.name || new URL(source.url).hostname;
  return `<p class="muted">Source: <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)}</a></p>`;
}

const LEGEND = `<p class="legend"><span class="chip">from source</span><span class="chip chip-ai">added by AI</span></p>`;

// ISO week so the plan rolls over on Mondays.
function isoWeek(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return { year: d.getUTCFullYear(), week: Math.ceil(((d - yearStart) / 86400000 + 1) / 7) };
}

// Seeded random so every visitor sees the same plan for a given week.
function seededRandom(seed) {
  return function () {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function weekPlan(recipes, date) {
  if (!recipes.length) return [];
  const { year, week } = isoWeek(date);
  const rand = seededRandom(year * 100 + week);
  // Sort first so reordering recipes.js doesn't reshuffle the plan.
  const pool = [...recipes].sort((a, b) => a.id.localeCompare(b.id));
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return DAYS.map((day, i) => ({ day, recipe: pool[i % pool.length] }));
}

function renderWeek() {
  const today = new Date();
  const todayIndex = (today.getDay() + 6) % 7; // JS weeks start on Sunday
  document.getElementById("week-label").textContent = `Week ${isoWeek(today).week}`;
  const weekList = document.getElementById("week-list");
  const plan = weekPlan(window.RECIPES, today);
  if (!plan.length) {
    weekList.innerHTML = `<li class="muted">No recipes yet.</li>`;
    return;
  }
  weekList.innerHTML = plan
    .map(({ day, recipe }, i) => {
      const isToday = i === todayIndex;
      return `
        <li class="${isToday ? "today" : ""}">
          <span class="day">${day}${isToday ? " · today" : ""}</span>
          <a href="${recipeUrl(recipe, "week")}">${escapeHtml(recipe.title)}</a>
          <span class="muted">${formatTime(recipe.cookTimeMin)}</span>
        </li>`;
    })
    .join("");
}

function renderList() {
  const selected = new Set();
  const search = document.getElementById("search");
  const filters = document.getElementById("tag-filters");
  const allLabels = [...new Set(window.RECIPES.flatMap(labelsOf))].sort();

  filters.innerHTML = allLabels
    .map((l) => `<button type="button" class="chip" aria-pressed="false" data-label="${escapeHtml(l)}">${escapeHtml(l)}</button>`)
    .join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const label = btn.dataset.label;
    if (selected.has(label)) selected.delete(label);
    else selected.add(label);
    btn.setAttribute("aria-pressed", String(selected.has(label)));
    update();
  });
  search.addEventListener("input", update);

  function update() {
    const query = search.value.trim().toLowerCase();
    const matches = window.RECIPES.filter((r) => {
      const labels = labelsOf(r);
      const hasLabels = [...selected].every((l) => labels.includes(l));
      const hasText =
        !query ||
        r.title.toLowerCase().includes(query) ||
        recipeIngredients(r).some((i) => i.toLowerCase().includes(query)) ||
        (r.ingredientSections || []).some((section) => section.title.toLowerCase().includes(query));
      return hasLabels && hasText;
    }).sort((a, b) => a.title.localeCompare(b.title));

    document.getElementById("result-count").textContent = `${matches.length} of ${window.RECIPES.length} recipes`;
    document.getElementById("recipe-list").innerHTML = matches.length
      ? matches.map((r) => recipeCard(r, "recipes")).join("")
      : `<li class="muted">No recipes yet.</li>`;
  }
  update();
}

function renderSeasonal() {
  const now = currentSeason();
  let season = now;
  const tabs = document.getElementById("season-tabs");
  const list = document.getElementById("season-list");

  tabs.innerHTML = SEASONS.map(
    (s) => `<button type="button" class="chip" data-season="${s}">${capitalize(s)}${s === now ? " · now" : ""}</button>`
  ).join("");

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    season = btn.dataset.season;
    update();
  });

  function update() {
    for (const btn of tabs.querySelectorAll("button")) {
      btn.setAttribute("aria-pressed", String(btn.dataset.season === season));
    }
    const matches = window.RECIPES.filter((r) => (r.seasons || []).includes(season))
      .sort((a, b) => a.title.localeCompare(b.title));
    list.innerHTML = matches.length
      ? matches.map((r) => recipeCard(r, "seasonal")).join("")
      : `<li class="muted">No ${season} recipes yet.</li>`;
  }
  update();
}

function showView() {
  const hash = location.hash.slice(1);
  const current = VIEWS.includes(hash) ? hash : "recipes";
  for (const view of VIEWS) {
    document.getElementById(`view-${view}`).hidden = view !== current;
  }
  for (const link of document.querySelectorAll(".nav a")) {
    if (link.dataset.view === current) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function renderIndex() {
  renderWeek();
  renderList();
  renderSeasonal();
  showView();
  window.addEventListener("hashchange", showView);
}

function renderRecipe() {
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  const from = VIEWS.includes(params.get("from")) ? params.get("from") : "recipes";
  const r = window.RECIPES.find((x) => x.id === id);
  const main = document.querySelector("main");

  if (!r) {
    main.innerHTML = `<p>Recipe not found. <a href="index.html">Back to all recipes</a></p>`;
    return;
  }

  document.title = `${r.title} · Cookbook`;
  main.innerHTML = `
    <a href="index.html#${from}" class="back">← ${VIEW_TITLES[from]}</a>
    ${recipeImage(r, "hero")}
    <h1>${escapeHtml(r.title)}</h1>
    ${r.description ? `<p class="lead">${escapeHtml(r.description)}</p>` : ""}
    <p class="muted">${formatTime(r.cookTimeMin)} · ${r.servings} servings</p>
    ${sourceLink(r.source)}
    ${chips(r)}
    ${(r.aiLabels || []).length ? LEGEND : ""}
    <div class="recipe-body">
      <section>
        <h2>Ingredients</h2>
      ${renderIngredientContent(r)}
      </section>
      <section>
        <h2>Steps</h2>
        <div class="instruction-content">${renderInstructions(r)}</div>
      </section>
    </div>`;
  const instructionsToggle = main.querySelector(".instructions-toggle");
  if (instructionsToggle) {
    const summary = main.querySelector("#instruction-summary");
    const instructionsPanel = main.querySelector("#original-instructions");
    instructionsToggle.addEventListener("click", () => {
      const showingOriginal = instructionsToggle.getAttribute("aria-pressed") === "true";
      instructionsToggle.setAttribute("aria-pressed", String(!showingOriginal));
      summary.hidden = !showingOriginal;
      instructionsPanel.hidden = showingOriginal;
      instructionsToggle.textContent = showingOriginal ? "Show original instructions" : "Show AI summary";
    });
  }
}
