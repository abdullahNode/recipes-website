// recipes
// ingredients are [amount, text] so the servings buttons can change the amount
const recipes = [
  {
    id: "banana-bread", title: "Brown Butter Banana Bread", img: "images/banana-bread.jpg",
    category: "Desserts", difficulty: "Easy", rating: 4.9, reviews: 182, time: "60 min", servings: 8,
    author: "Layla Hassan", added: 6,
    description: "A nutty, caramel-scented loaf that uses overripe bananas and rewards patience with a tender crumb.",
    ingredients: [[3, "ripe bananas, mashed"], [80, "g unsalted butter, browned"], [150, "g light brown sugar"], [1, "large egg"], [1, "tsp vanilla extract"], [200, "g plain flour"], [1, "tsp baking soda"], [0.5, "tsp sea salt"]],
    steps: [
      "Brown the butter in a light pan until nutty and golden, about 5 minutes. Let it cool slightly.",
      "Whisk the mashed bananas, sugar, egg and vanilla, then fold in the browned butter.",
      "Stir in the flour, baking soda and salt until just combined. Don't overmix.",
      "Pour into a greased 900 g loaf tin and bake at 175 °C for 55 to 60 minutes.",
      "Cool in the tin for 15 minutes, then transfer to a rack before slicing.",
    ],
  },
  {
    id: "beet-salad", title: "Roasted Beet & Orange Salad", img: "images/beet-salad.jpg",
    category: "Vegan", difficulty: "Easy", rating: 4.8, reviews: 96, time: "25 min", servings: 2,
    author: "Sami K.", added: 2,
    description: "Sweet roasted beets, juicy orange and peppery leaves with a bright citrus dressing.",
    ingredients: [[3, "medium beets, roasted"], [2, "oranges, segmented"], [60, "g rocket leaves"], [30, "g walnuts"], [2, "tbsp olive oil"], [1, "tbsp red wine vinegar"]],
    steps: ["Slice the roasted beets into wedges.", "Arrange the leaves, beets and orange on a plate.", "Whisk the oil and vinegar, drizzle over and top with walnuts."],
  },
  {
    id: "chicken-traybake", title: "Lemon Herb Chicken Traybake", img: "images/chicken-traybake.jpg",
    category: "Dinners", difficulty: "Medium", rating: 4.7, reviews: 140, time: "40 min", servings: 4,
    author: "Nour A.", added: 4,
    description: "Crispy chicken thighs roasted with lemon, garlic, herbs and baby potatoes in one tray.",
    ingredients: [[8, "chicken thighs"], [500, "g baby potatoes, halved"], [1, "lemon, sliced"], [4, "garlic cloves"], [2, "tbsp olive oil"], [1, "tbsp fresh thyme"]],
    steps: ["Heat the oven to 200 °C.", "Toss everything in a tray with oil, salt and pepper.", "Roast for 35 to 40 minutes until golden and cooked through."],
  },
  {
    id: "lentil-soup", title: "Spiced Red Lentil Soup", img: "images/lentil-soup.jpg",
    category: "Soups", difficulty: "Easy", rating: 4.6, reviews: 88, time: "35 min", servings: 4,
    author: "Layla Hassan", added: 1,
    description: "A warming, budget-friendly soup with cumin, paprika and a squeeze of lemon.",
    ingredients: [[250, "g red lentils"], [1, "onion, chopped"], [2, "carrots, diced"], [1, "tsp cumin"], [1, "tsp paprika"], [1, "litre vegetable stock"]],
    steps: ["Soften the onion and carrot in a little oil.", "Add the spices, lentils and stock and simmer for 25 minutes.", "Blend until smooth and finish with lemon juice."],
  },
  {
    id: "miso-salmon", title: "Miso Glazed Salmon", img: "images/miso-salmon.jpg",
    category: "Grilling", difficulty: "Easy", rating: 4.9, reviews: 121, time: "20 min", servings: 2,
    author: "Sami K.", added: 3,
    description: "Sticky, savoury miso salmon grilled in minutes and served with spring onions.",
    ingredients: [[2, "salmon fillets"], [2, "tbsp white miso"], [1, "tbsp honey"], [1, "tbsp soy sauce"], [2, "spring onions, sliced"]],
    steps: ["Mix the miso, honey and soy sauce.", "Brush over the salmon and grill for 8 to 10 minutes.", "Top with spring onions and serve."],
  },
  {
    id: "sourdough", title: "Rustic Sourdough Loaf", img: "images/sourdough.jpg",
    category: "Breakfast", difficulty: "Medium", rating: 4.8, reviews: 74, time: "3 hr", servings: 10,
    author: "Nour A.", added: 5,
    description: "A crackly-crusted loaf with an open, chewy crumb. Perfect for weekend baking.",
    ingredients: [[500, "g bread flour"], [350, "ml water"], [100, "g active starter"], [10, "g salt"]],
    steps: ["Mix the flour, water and starter, then rest for 1 hour.", "Add salt, then stretch and fold every 30 minutes for 2 hours.", "Shape, proof and bake at 240 °C for 40 minutes."],
  },
];

const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);

// saved in the browser (no backend yet)
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
// user text goes into innerHTML, so escape it
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const published = load("recipes", []);
recipes.push(...published);

// avatar: shows your initial when logged in, click to log out
const user = load("user", null);
const avatar = $(".nav a.avatar");
if (user && avatar) {
  avatar.textContent = user.name.charAt(0).toUpperCase();
  avatar.title = `Logged in as ${user.name} (click to log out)`;
  avatar.href = "#";
  avatar.addEventListener("click", (e) => {
    e.preventDefault();
    if (!confirm(`Log out of ${user.name}?`)) return;
    localStorage.removeItem("user");
    location.reload();
  });
}

function showError(form, message) {
  let el = form.querySelector(".error");
  if (!el) {
    el = document.createElement("p");
    el.className = "error";
    el.setAttribute("role", "alert");
    form.appendChild(el);
  }
  el.textContent = message;
}

function cardHTML(r) {
  return `
    <a class="recipe-card" href="recipe.html?id=${r.id}">
      <img src="${esc(r.img)}" alt="${esc(r.title)}">
      <h3>${esc(r.title)}</h3>
      <div class="meta"><span>★ ${r.rating}</span><span>${esc(r.time)}</span><span class="diff">${esc(r.difficulty)}</span></div>
    </a>`;
}

// home
if ($("#trending")) {
  $("#trending").innerHTML = recipes.slice(1, 5).map(cardHTML).join("");
}

// explore
if ($("#explore-grid")) {
  let category = params.get("cat") || "";
  let sort = params.get("sort") === "newest" ? "newest" : "popular";
  const input = $("#explore-search");
  input.value = params.get("q") || "";

  function render() {
    const q = input.value.toLowerCase().trim();
    let list = recipes.filter((r) =>
      (!category || r.category === category) &&
      (!q || (r.title + " " + r.category + " " + r.ingredients.join(" ")).toLowerCase().includes(q))
    );
    // same order as my figma
    const popular = ["beet-salad", "chicken-traybake", "lentil-soup", "miso-salmon", "banana-bread", "sourdough"];
    const rank = (r) => (popular.indexOf(r.id) + 1) || popular.length + 1; // your own recipes go last
    list.sort((a, b) => (sort === "popular" ? rank(a) - rank(b) : a.added - b.added));
    $("#explore-grid").innerHTML = list.length
      ? list.map(cardHTML).join("")
      : `<p class="empty" style="grid-column:1/-1">No recipes found. Try another search.</p>`;
    document.querySelectorAll("#categories .chip").forEach((c) =>
      c.classList.toggle("active", c.dataset.cat === category));
    document.querySelectorAll(".sort button").forEach((b) =>
      b.classList.toggle("active", b.dataset.sort === sort));
  }

  $("#explore-form").addEventListener("submit", (e) => { e.preventDefault(); render(); });
  input.addEventListener("input", render);
  document.querySelectorAll("#categories .chip").forEach((c) =>
    c.addEventListener("click", () => { category = category === c.dataset.cat ? "" : c.dataset.cat; render(); }));
  document.querySelectorAll(".sort button").forEach((b) =>
    b.addEventListener("click", () => { sort = b.dataset.sort; render(); }));
  render();
}

// recipe page
if ($("#recipe")) {
  const r = recipes.find((x) => x.id === params.get("id")) || recipes[0];
  let servings = r.servings;
  document.title = r.title + " | Recipes";
  $("#r-img").src = r.img;
  $("#r-img").alt = r.title;
  $("#r-label").textContent = `${r.category} · ${r.difficulty}`;
  $("#r-title").textContent = r.title;
  $("#r-author").textContent = "by " + r.author;
  $("#r-meta").innerHTML = `<span>★ ${r.rating} (${r.reviews} reviews)</span><span>${esc(r.time)}</span><span>Serves ${r.servings}</span>`;
  $("#r-steps").innerHTML = r.steps.map((s, i) => `<li><span class="num">${i + 1}</span><span>${esc(s)}</span></li>`).join("");

  const nice = (n) => (n === 0.5 ? "½" : Math.round(n * 10) / 10);
  function renderIngredients() {
    $("#r-servings").textContent = servings + " servings";
    $("#r-ingredients").innerHTML = r.ingredients
      .map(([amt, text]) => `<li><label><input type="checkbox"><span>${amt === null ? "" : nice((amt * servings) / r.servings)} ${esc(text)}</span></label></li>`)
      .join("");
  }
  $("#minus").onclick = () => { if (servings > 1) { servings--; renderIngredients(); } };
  $("#plus").onclick = () => { servings++; renderIngredients(); };
  renderIngredients();

  // the sample comments belong to the built-in recipes
  if (published.some((x) => x.id === r.id)) {
    $(".comments").hidden = $(".comments").previousElementSibling.hidden = true;
  }

  $("#back").onclick = (e) => {
    if (history.length > 1) { e.preventDefault(); history.back(); } // otherwise follow the link to explore
  };

  function showSaved() {
    const saved = load("saved", []).includes(r.id);
    $("#save").classList.toggle("saved", saved);
    $("#save").textContent = saved ? "♥ Saved" : "♡ Save recipe";
  }
  $("#save").onclick = () => {
    const ids = load("saved", []);
    store("saved", ids.includes(r.id) ? ids.filter((id) => id !== r.id) : [...ids, r.id]);
    showSaved();
  };
  showSaved();

  // share popup
  const modal = $("#share-modal");
  $("#share").onclick = () => modal.classList.add("open");
  function closeShare() {
    modal.classList.remove("open");
    $("#copy").classList.remove("copied");
    $("#copy").textContent = "Copy link";
  }
  $("#close-share").onclick = closeShare;
  modal.onclick = (e) => { if (e.target === modal) closeShare(); };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeShare(); });
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(location.href);
      $("#copy").classList.add("copied");
      $("#copy").textContent = "✓ Link copied!";
    } catch {
      prompt("Copy this link:", location.href);
    }
  };
}

// share page
if ($("#share-form")) {
  function addRow(listId, placeholder, numbered) {
    const list = $(listId);
    const row = document.createElement("div");
    row.className = "row";
    row.innerHTML = `${numbered ? '<span class="num"></span>' : ""}
      <input class="input" placeholder="${placeholder}">
      <button type="button" class="btn btn-pink">Remove</button>`;
    row.querySelector("button").onclick = () => { row.remove(); renumber(); };
    list.appendChild(row);
    renumber();
  }
  function renumber() {
    document.querySelectorAll("#ingredient-list .input").forEach((el, i) => (el.placeholder = "Ingredient " + (i + 1)));
    document.querySelectorAll("#step-list .row").forEach((row, i) => {
      row.querySelector(".num").textContent = i + 1;
      row.querySelector(".input").placeholder = "Describe step " + (i + 1);
    });
  }
  for (let i = 0; i < 3; i++) { addRow("#ingredient-list", "", false); addRow("#step-list", "", true); }
  $("#add-ingredient").onclick = () => addRow("#ingredient-list", "", false);
  $("#add-step").onclick = () => addRow("#step-list", "", true);

  document.querySelectorAll("#difficulty .chip").forEach((c) =>
    c.addEventListener("click", () => {
      document.querySelectorAll("#difficulty .chip").forEach((x) => x.classList.remove("active"));
      c.classList.add("active");
    }));

  // show file name after picking a photo
  $("#photo").addEventListener("change", (e) => {
    const f = e.target.files[0];
    $("#upload-text").textContent = f ? "Selected: " + f.name : "Upload a photo";
  });

  // shrink the photo so it fits in browser storage
  async function readPhoto(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, 1000 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#fff"; // transparent PNGs would turn black as JPEG
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/jpeg", 0.8);
  }

  // "200g flour" -> [200, "g flour"], "1 1/2 cups milk" -> [1.5, "cups milk"], "salt" -> [null, "salt"]
  function parseIngredient(line) {
    const m = line.match(/^(?:(\d+)\s+)?(\d+)\/([1-9]\d*)\s*(?=\D)(.*)$/);
    if (m) return [Number(m[1] || 0) + m[2] / m[3], m[4]];
    const n = line.match(/^(\d+(?:\.\d+)?)(?:\s+|(?=[a-z]))(\D.*)$/i);
    return n ? [Number(n[1]), n[2]] : [null, line];
  }

  const values = (selector) => [...document.querySelectorAll(selector)].map((el) => el.value.trim()).filter(Boolean);
  const form = $("#share-form");
  let publishing = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (publishing) return;
    const title = $("#title").value.trim();
    const ingredients = values("#ingredient-list .input");
    const steps = values("#step-list .input");
    if (!title || !ingredients.length || !steps.length) {
      return showError(form, "Add a title, at least one ingredient and at least one step.");
    }
    const file = $("#photo").files[0];
    if (file && file.size > 10 * 1024 * 1024) return showError(form, "That photo is over 10 MB.");

    publishing = true;
    let img = "images/hero.jpg";
    try {
      if (file) img = await readPhoto(file);
    } catch {
      publishing = false;
      return showError(form, "That photo couldn't be read. Try another JPG or PNG.");
    }
    const prep = $("#prep").value;
    const recipe = {
      id: "my-" + Date.now(), title, img,
      category: "Community", difficulty: $("#difficulty .chip.active").textContent,
      rating: "New", reviews: 0, time: prep ? prep + " min" : "Time not set",
      servings: Number($("#serves").value) || 4,
      author: user ? user.name : "You", added: -Date.now(),
      description: $("#desc").value.trim(),
      ingredients: ingredients.map(parseIngredient), steps,
    };
    if (!store("recipes", [...load("recipes", []), recipe])) {
      publishing = false;
      return showError(form, "Couldn't save: browser storage is full or blocked.");
    }
    form.querySelector(".error")?.remove();
    $("#published").classList.add("open"); // stays "publishing" so it can't be added twice
  });
}

// login / register (accounts live in this browser only, until there's a backend)
const authForm = $("#auth-form");
if (authForm) {
  async function hash(text) {
    const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
  }

  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = authForm.querySelector('input[type="text"]'); // only on register
    const email = authForm.querySelector('input[type="email"]').value.trim().toLowerCase();
    const password = authForm.querySelector('input[type="password"]').value;
    const users = load("users", {});
    try {
      if (name) {
        if (!name.value.trim()) return showError(authForm, "Enter your name.");
        if (users[email]) return showError(authForm, "That email already has an account. Log in instead.");
        const salt = String(Math.random());
        users[email] = { name: name.value.trim(), salt, hash: await hash(salt + password) };
        if (!store("users", users)) return showError(authForm, "Couldn't save: browser storage is full or blocked.");
      } else if (!users[email] || users[email].hash !== (await hash(users[email].salt + password))) {
        return showError(authForm, "Wrong email or password. New here? Register first.");
      }
    } catch {
      return showError(authForm, "Accounts need https or localhost.");
    }
    if (!store("user", { name: users[email].name, email })) return showError(authForm, "Couldn't save: browser storage is blocked.");
    location.href = "index.html";
  });
}
