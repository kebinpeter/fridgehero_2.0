/**
 * FRIDGE HERO - Recipe Discovery Application
 * JavaScript Logic & Database
 */

// 1. Predefined Ingredients List with Categories, Emojis, and CSS Identifiers
const INGREDIENTS_DATA = [
  {
    category: "Proteins",
    items: [
      { id: "chicken", name: "Chicken", emoji: "🍗" },
      { id: "beef", name: "Beef", emoji: "🥩" },
      { id: "eggs", name: "Eggs", emoji: "🥚" },
      { id: "tofu", name: "Tofu", emoji: "🍢" },
      { id: "salmon", name: "Salmon", emoji: "🐟" }
    ]
  },
  {
    category: "Vegetables",
    items: [
      { id: "tomato", name: "Tomato", emoji: "🍅" },
      { id: "spinach", name: "Spinach", emoji: "🥬" },
      { id: "onion", name: "Onion", emoji: "🧅" },
      { id: "garlic", name: "Garlic", emoji: "🧄" },
      { id: "bell-pepper", name: "Bell Pepper", emoji: "🫑" },
      { id: "broccoli", name: "Broccoli", emoji: "🥦" },
      { id: "potato", name: "Potato", emoji: "🥔" },
      { id: "carrot", name: "Carrot", emoji: "🥕" }
    ]
  },
  {
    category: "Carbs & Grains",
    items: [
      { id: "rice", name: "Rice", emoji: "🍚" },
      { id: "pasta", name: "Pasta", emoji: "🍝" },
      { id: "bread", name: "Bread", emoji: "🍞" },
      { id: "noodles", name: "Noodles", emoji: "🍜" }
    ]
  },
  {
    category: "Pantry & Dairy",
    items: [
      { id: "cheese", name: "Cheese", emoji: "🧀" },
      { id: "butter", name: "Butter", emoji: "🧈" },
      { id: "milk", name: "Milk", emoji: "🥛" },
      { id: "olive-oil", name: "Olive Oil", emoji: "🫒" },
      { id: "soy-sauce", name: "Soy Sauce", emoji: "🍾" },
      { id: "honey", name: "Honey", emoji: "🍯" },
      { id: "lemon", name: "Lemon", emoji: "🍋" }
    ]
  }
];

// Flat list for easy lookups
const ALL_INGREDIENTS = INGREDIENTS_DATA.reduce((acc, cat) => [...acc, ...cat.items], []);

// 2. Comprehensive Recipe Database (20 Recipes)
const RECIPES_DATABASE = [
  {
    id: 1,
    name: "Creamy Garlic Parmesan Pasta",
    description: "A rich, velvety pasta tossed in a luxurious garlic butter cheese sauce. Quick comfort food at its finest.",
    category: "Pasta",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 620,
    difficulty: "Easy",
    ingredients: ["Pasta", "Garlic", "Butter", "Milk", "Cheese"],
    instructions: [
      "Boil the pasta in salted water according to package directions, then drain, reserving 1/2 cup of pasta water.",
      "Mince the garlic finely.",
      "In a large pan, melt the butter over medium heat. Add the minced garlic and sauté for 1-2 minutes until intensely fragrant.",
      "Pour in the milk and bring to a gentle simmer, stirring constantly.",
      "Stir in the grated cheese until fully melted and smooth.",
      "Add the drained pasta to the pan. Toss to coat in the creamy sauce, adding a splash of reserved pasta water if needed to adjust thickness.",
      "Season with salt and freshly ground pepper, then serve immediately."
    ]
  },
  {
    id: 2,
    name: "Honey Garlic Chicken Stir Fry",
    description: "Tender chicken chunks seared and coated in a sticky honey-soy glaze, served with carrots and broccoli.",
    category: "Poultry",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 480,
    difficulty: "Medium",
    ingredients: ["Chicken", "Garlic", "Honey", "Soy Sauce", "Broccoli", "Carrot"],
    instructions: [
      "Cut the chicken breast into bite-sized cubes. Chop broccoli into small florets and thinly slice the carrot.",
      "In a small bowl, whisk together the honey, soy sauce, and minced garlic to create the stir-fry glaze.",
      "Heat a splash of olive oil in a skillet or wok over medium-high heat. Add the chicken cubes and sear until golden and cooked through (5-6 minutes). Remove and set aside.",
      "In the same skillet, toss in the broccoli and carrots. Sauté for 3-4 minutes until crisp-tender.",
      "Return the chicken to the skillet, pour in the honey-garlic glaze, and simmer for 2-3 minutes until the sauce thickens and wraps everything.",
      "Serve warm over steaming hot rice."
    ]
  },
  {
    id: 3,
    name: "Spanish Tortilla (Potato Omelette)",
    description: "A classic Spanish dish of sliced potatoes and caramelized onions bound together by whisked eggs. Perfect hot or cold.",
    category: "Breakfast / Dinner",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 4,
    calories: 340,
    difficulty: "Medium",
    ingredients: ["Eggs", "Potato", "Onion", "Olive Oil"],
    instructions: [
      "Peel the potatoes and slice them into thin rounds. Thinly slice the onion.",
      "Heat a generous amount of olive oil in a non-stick pan. Add the potatoes and onions. Cook gently over low-medium heat until soft but not browned (about 12-15 minutes).",
      "Drain the potatoes and onions, reserving the olive oil.",
      "In a large bowl, whisk the eggs with salt. Fold in the warm potatoes and onions, and let sit for 5 minutes.",
      "Heat 1 tablespoon of the reserved oil in a clean non-stick skillet. Pour in the egg mixture and cook on low heat until the bottom is golden.",
      "Slide the tortilla onto a flat plate, flip the pan over the plate, flip the tortilla back into the pan, and cook the other side for 3-4 minutes.",
      "Let cool slightly, slice into wedges, and serve."
    ]
  },
  {
    id: 4,
    name: "Crispy Tofu Veggie Rice Bowl",
    description: "Sautéed tofu cubes and colorful vegetables tossed in soy sauce, served over a bed of warm rice.",
    category: "Vegetarian",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 410,
    difficulty: "Easy",
    ingredients: ["Tofu", "Broccoli", "Bell Pepper", "Carrot", "Rice", "Soy Sauce"],
    instructions: [
      "Prepare your rice ahead of time so it is hot and ready.",
      "Press the tofu with a clean towel to remove excess water, then cut into 1-inch cubes. Dice the bell pepper and chop the broccoli and carrots.",
      "Heat olive oil in a pan and sear tofu cubes on all sides until golden brown and crispy. Set aside.",
      "In the same pan, add the broccoli, carrots, and bell peppers. Sauté for 5 minutes until tender-crisp.",
      "Return the crispy tofu to the pan, drizzle with soy sauce, and toss together for 2 minutes.",
      "Assemble bowls by layering rice on the bottom, followed by the crispy tofu and sautéed vegetables."
    ]
  },
  {
    id: 5,
    name: "Garlic Herb Butter Salmon",
    description: "Perfectly pan-seared salmon fillets basted with a vibrant lemon-garlic butter sauce on a bed of fresh spinach.",
    category: "Seafood",
    prepTime: "10 mins",
    cookTime: "12 mins",
    servings: 2,
    calories: 520,
    difficulty: "Medium",
    ingredients: ["Salmon", "Garlic", "Butter", "Lemon", "Spinach"],
    instructions: [
      "Pat the salmon fillets dry with paper towels and season both sides with salt and pepper.",
      "Heat a skillet with olive oil over medium-high heat. Add salmon skin-side down and sear for 4-5 minutes until crispy. Flip and cook the other side for 3 minutes.",
      "Reduce heat to low, add butter, minced garlic, and lemon juice to the pan. Spoon the melted butter sauce repeatedly over the salmon fillets.",
      "Toss the fresh spinach directly into the pan alongside the salmon. Let it wilt in the warm garlic butter sauce (1-2 minutes).",
      "Plate the salmon on top of the wilted spinach bed, pour remaining pan butter over top, and serve with lemon wedges."
    ]
  },
  {
    id: 6,
    name: "Classic Tomato Soup & Grilled Cheese",
    description: "Rich, slow-simmered tomato soup served alongside a perfectly golden, crispy cheese melt for ultimate dipping.",
    category: "Comfort Food",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 2,
    calories: 780,
    difficulty: "Easy",
    ingredients: ["Tomato", "Bread", "Cheese", "Butter", "Garlic", "Onion"],
    instructions: [
      "Chop the onion and garlic. In a soup pot, melt 1 tbsp butter and cook onions and garlic until translucent.",
      "Roughly chop the fresh tomatoes and add to the pot. Simmer for 15 minutes, stirring occasionally, until soft.",
      "Use a blender (or potato masher) to blend the soup until smooth. Season to taste with salt, pepper, and a pinch of sugar.",
      "Assemble the sandwich: Butter the outer sides of two bread slices, and sandwich cheese slices in between.",
      "Grill the sandwich in a skillet on medium heat until the bread is golden brown and the cheese is fully melted.",
      "Serve the hot tomato soup in bowls paired with the grilled cheese cut diagonally."
    ]
  },
  {
    id: 7,
    name: "Rustic Potato Spinach Hash",
    description: "Crispy pan-fried potato cubes with wilted spinach, sautéed onions, garlic, and fried eggs cracked on top.",
    category: "Breakfast / Brunch",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 2,
    calories: 390,
    difficulty: "Easy",
    ingredients: ["Potato", "Spinach", "Onion", "Garlic", "Eggs", "Olive Oil"],
    instructions: [
      "Wash potatoes and dice into small 1/2-inch cubes. Finely chop onion and mince garlic.",
      "Heat olive oil in a skillet over medium heat. Add potatoes and cook, stirring occasionally, until golden and tender (about 12-15 minutes).",
      "Stir in the onion and garlic. Cook for 3-4 minutes until soft.",
      "Add the spinach to the skillet, stirring until fully wilted into the potato mixture.",
      "Create small hollows in the potato mix, and crack the eggs directly into the spaces. Season with salt and pepper.",
      "Cover the skillet with a lid and cook for 4-5 minutes until egg whites are set but yolks remain runny. Serve warm from the skillet."
    ]
  },
  {
    id: 8,
    name: "Beef & Broccoli Stir Fry",
    description: "Thinly sliced steak and fresh broccoli stir-fried in a savory soy-honey sauce. Better than takeout!",
    category: "Beef",
    prepTime: "15 mins",
    cookTime: "10 mins",
    servings: 3,
    calories: 490,
    difficulty: "Medium",
    ingredients: ["Beef", "Broccoli", "Rice", "Garlic", "Soy Sauce", "Honey"],
    instructions: [
      "Slice the beef thinly across the grain. Cut broccoli into bite-sized florets.",
      "In a small bowl, mix soy sauce, honey, minced garlic, and a splash of water.",
      "Sauté broccoli in a hot pan with a splash of water for 3 minutes until vibrant green, then remove.",
      "Add oil to the same pan, turn heat up high, and sear the beef slices quickly until browned (2-3 minutes).",
      "Return broccoli to the pan, pour the sauce over top, and toss for 1-2 minutes until the sauce coats everything in a glossy glaze.",
      "Serve hot over a bed of fluffy white rice."
    ]
  },
  {
    id: 9,
    name: "Lemon Garlic Chicken Breast",
    description: "Sautéed chicken breasts finished in a bright, zesty pan sauce made with fresh garlic, butter, and lemon juice.",
    category: "Poultry",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 450,
    difficulty: "Easy",
    ingredients: ["Chicken", "Lemon", "Garlic", "Butter", "Onion"],
    instructions: [
      "Butterfly the chicken breasts or slice them thin for quicker cooking. Season with salt and pepper.",
      "Melt 1 tbsp butter and 1 tbsp oil in a skillet over medium-high heat. Sear the chicken for 5-6 minutes per side until fully cooked. Set aside.",
      "Add onion and minced garlic to the same pan. Sauté for 2 minutes until translucent.",
      "Squeeze in lemon juice and add the remaining butter. Swirl the pan to emulsify the butter into a silky lemon sauce.",
      "Pour the warm lemon-garlic sauce over the chicken breasts and garnish with lemon wheels before serving."
    ]
  },
  {
    id: 10,
    name: "Tomato Spinach Egg Scramble",
    description: "Fluffy eggs scrambled with fresh cherry tomatoes, baby spinach, and a sprinkle of melted cheese. Healthy and fast.",
    category: "Breakfast",
    prepTime: "5 mins",
    cookTime: "5 mins",
    servings: 1,
    calories: 280,
    difficulty: "Easy",
    ingredients: ["Eggs", "Tomato", "Spinach", "Cheese", "Olive Oil"],
    instructions: [
      "Whisk the eggs in a bowl with a pinch of salt, pepper, and a splash of milk (if available).",
      "Heat olive oil in a non-stick pan over medium heat. Sauté chopped tomatoes and spinach for 2 minutes until spinach is wilted.",
      "Pour in the whisked eggs and cook, stirring gently with a spatula, until soft folds form.",
      "Just before the eggs are fully set, sprinkle grated cheese on top and let it melt. Remove from heat and serve warm."
    ]
  },
  {
    id: 11,
    name: "Soy Ginger Noodles with Veggies",
    description: "Stir-fried noodles tossed in an aromatic soy sauce reduction, packed with julienned carrots, bell peppers, and onion.",
    category: "Noodles",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 2,
    calories: 430,
    difficulty: "Easy",
    ingredients: ["Noodles", "Soy Sauce", "Garlic", "Onion", "Bell Pepper", "Carrot"],
    instructions: [
      "Cook noodles in boiling water according to package directions, drain, and set aside.",
      "Thinly slice onion, bell pepper, and carrots. Mince garlic.",
      "Heat olive oil in a pan, and sauté garlic and onion for 2 minutes.",
      "Add carrots and bell peppers, cooking for 3 minutes until slightly tender.",
      "Toss in the cooked noodles, pour soy sauce over top, and stir-fry on high heat for 2 minutes until fully integrated and glazed."
    ]
  },
  {
    id: 12,
    name: "Cheesy Garlic Bread",
    description: "Crispy sliced bread brushed with garlic butter and topped with a thick, golden layer of bubbling melted cheese.",
    category: "Appetizer / Snack",
    prepTime: "5 mins",
    cookTime: "8 mins",
    servings: 3,
    calories: 310,
    difficulty: "Easy",
    ingredients: ["Bread", "Garlic", "Butter", "Cheese"],
    instructions: [
      "Preheat your oven or toaster oven to 400°F (200°C), or prepare a skillet.",
      "Mash minced garlic into softened butter until well combined.",
      "Spread the garlic butter generously over slices of bread.",
      "Top the buttered bread with a thick layer of shredded cheese.",
      "Bake in the oven for 6-8 minutes (or toast in a covered pan over low-medium heat) until the bread is crunchy and the cheese is melted and bubbling."
    ]
  },
  {
    id: 13,
    name: "Stir-Fried Beef Noodles",
    description: "Slices of tender beef sautéed with thick noodles, bell peppers, onions, and garlic in a savory glaze.",
    category: "Noodles",
    prepTime: "15 mins",
    cookTime: "10 mins",
    servings: 2,
    calories: 580,
    difficulty: "Medium",
    ingredients: ["Beef", "Noodles", "Garlic", "Bell Pepper", "Soy Sauce", "Onion"],
    instructions: [
      "Cook noodles, drain, and set aside. Slice beef thinly, and chop onions and bell peppers.",
      "Heat oil in a pan or wok on high heat. Add beef and flash-fry until browned (2 mins). Set beef aside.",
      "Reduce heat to medium. Add garlic, onions, and bell peppers, sautéing for 3 minutes.",
      "Return beef to the pan, add the cooked noodles, and pour in soy sauce.",
      "Toss continuously over high heat for 2 minutes until everything is evenly coated and steaming hot."
    ]
  },
  {
    id: 14,
    name: "Crispy Potato Skins",
    description: "Baked potato halves scooped out, crisp-fried, and stuffed with melted cheese, green onions, and butter.",
    category: "Snack / Appetizer",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 2,
    calories: 450,
    difficulty: "Medium",
    ingredients: ["Potato", "Cheese", "Butter", "Onion"],
    instructions: [
      "Boil or bake the potatoes until fully tender inside.",
      "Cut the potatoes in half lengthwise and scoop out the flesh, leaving a 1/4-inch shell (save the filling for mash!).",
      "Brush the inside and outside of the potato shells with melted butter.",
      "Bake in a hot oven or pan-sear skin-side down until crispy.",
      "Fill the hollows with grated cheese and finely chopped onion. Cook until cheese melts completely and bubbly."
    ]
  },
  {
    id: 15,
    name: "Creamy Spinach Chicken Pasta",
    description: "Golden seared chicken tossed with penne pasta and wilted spinach in a creamy, garlic-infused cheese sauce.",
    category: "Pasta",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 690,
    difficulty: "Medium",
    ingredients: ["Chicken", "Spinach", "Pasta", "Milk", "Garlic", "Cheese"],
    instructions: [
      "Cook pasta in salted boiling water; drain and set aside.",
      "Season chicken breast cubes, and pan-fry in olive oil until fully cooked. Set aside.",
      "In the same pan, melt a touch of butter and sauté minced garlic for 1 minute. Add spinach and let it wilt.",
      "Pour in milk and bring to a simmer. Slowly whisk in cheese until a thick, smooth sauce forms.",
      "Toss the pasta and cooked chicken back into the skillet. Stir until heated through and coated in sauce."
    ]
  },
  {
    id: 16,
    name: "Tofu Scramble Toast",
    description: "Healthy crumbled tofu seasoned with garlic and onion, scrambled with spinach and tomatoes on top of crispy toasted bread.",
    category: "Vegetarian",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 2,
    calories: 320,
    difficulty: "Easy",
    ingredients: ["Tofu", "Bread", "Spinach", "Tomato", "Garlic", "Olive Oil"],
    instructions: [
      "Toast bread slices until golden brown.",
      "Mash the tofu in a bowl using a fork until it resembles scrambled eggs.",
      "Heat olive oil in a pan, and sauté minced garlic, diced tomato, and spinach for 2-3 minutes.",
      "Add the crumbled tofu to the pan. Season with salt, pepper, and turmeric (if available) for color.",
      "Sauté for 5 minutes, stirring occasionally, until tofu is hot and slightly dried.",
      "Spoon the tofu scramble over the toasted bread and serve immediately."
    ]
  },
  {
    id: 17,
    name: "Honey Soy Salmon with Rice",
    description: "Perfectly glazed salmon fillet cooked in a honey-soy marinade, served with fresh lemon slices and white rice.",
    category: "Seafood",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 2,
    calories: 540,
    difficulty: "Easy",
    ingredients: ["Salmon", "Honey", "Soy Sauce", "Rice", "Garlic", "Lemon"],
    instructions: [
      "Prepare your rice so it is hot and steaming.",
      "In a bowl, combine honey, soy sauce, minced garlic, and a squeeze of fresh lemon juice.",
      "Place salmon in a hot skillet with olive oil. Sear for 4 minutes skin-side down.",
      "Flip salmon, pour the honey-soy sauce into the pan, and cook for 3-4 minutes, basting the fish with the sauce as it caramelizes.",
      "Serve the glazed salmon over rice, drizzled with the sweet, sticky pan sauce and garnished with lemon slices."
    ]
  },
  {
    id: 18,
    name: "Cheesy Broccoli Rice Casserole",
    description: "A comforting blend of chicken, tender broccoli florets, and rice bound by a creamy, bubbly cheddar cheese sauce.",
    category: "Casserole",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 3,
    calories: 590,
    difficulty: "Medium",
    ingredients: ["Rice", "Broccoli", "Cheese", "Milk", "Butter", "Chicken"],
    instructions: [
      "Dice chicken breast and pan-fry in butter until cooked. Set aside.",
      "Steam broccoli florets for 3 minutes until tender-crisp.",
      "In a saucepan, melt butter, stir in milk and cheese, cooking on low heat until cheese is melted and sauce is thick.",
      "In a large bowl, combine cooked rice, cooked chicken, steamed broccoli, and the cheese sauce.",
      "Transfer to a skillet or baking dish, top with extra cheese, and heat covered for 5 minutes until hot and bubbling."
    ]
  },
  {
    id: 19,
    name: "Savory Tomato Beef Skillet",
    description: "Juicy beef strips cooked with aromatic onions, garlic, and crushed fresh tomatoes, simmered to perfection.",
    category: "Beef",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 2,
    calories: 460,
    difficulty: "Easy",
    ingredients: ["Beef", "Tomato", "Onion", "Garlic", "Olive Oil"],
    instructions: [
      "Thinly slice the beef steak. Dice tomatoes, onions, and mince garlic.",
      "Heat olive oil in a skillet over high heat. Sear beef strips until browned (2-3 minutes). Remove beef and set aside.",
      "Lower heat to medium, add onion and garlic to the pan, cooking until soft (3 minutes).",
      "Add diced tomatoes to the skillet, cook for 5 minutes until they break down into a rustic sauce.",
      "Return the beef to the skillet, season with salt and pepper, and simmer for 2 minutes to blend flavors. Serve hot."
    ]
  },
  {
    id: 20,
    name: "Egg Fried Rice",
    description: "Classic Chinese wok fried rice tossed with scrambled eggs, caramelized onions, garlic, and savory soy sauce.",
    category: "Rice",
    prepTime: "5 mins",
    cookTime: "10 mins",
    servings: 2,
    calories: 380,
    difficulty: "Easy",
    ingredients: ["Rice", "Eggs", "Garlic", "Onion", "Soy Sauce", "Butter"],
    instructions: [
      "Finely chop the onion and mince garlic.",
      "In a skillet, melt a tablespoon of butter and cook onion and garlic until soft and lightly golden.",
      "Push onions to the side of the pan. Crack eggs into the empty space and scramble until soft-set.",
      "Add cold, pre-cooked rice to the pan, breaking up any clumps with a spatula.",
      "Drizzle soy sauce over the rice, and stir-fry everything together on high heat for 3-4 minutes until piping hot and well mixed."
    ]
  }
];

// 3. UI State Management
const DEFAULT_API_KEY = "AQ.Ab8RN6I9GsJHomydiXJj-iJQgIkyJCMbU2fvoNtlZIL2DhfkIw";
let apiKey = localStorage.getItem("GEMINI_API_KEY") || DEFAULT_API_KEY;
let selectedIngredients = [];
let simulatedApiFailure = false; // Toggle to test API/network error handling

// 4. Initializing elements and rendering UI components
document.addEventListener("DOMContentLoaded", () => {
  renderIngredientsGrid();
  setupEventListeners();
  updateSubmitButton();

  // Populate key field in UI
  const keyInput = document.getElementById("gemini-api-key");
  if (keyInput) {
    keyInput.value = apiKey;
  }
});

// 5. Render the Ingredients Grid
function renderIngredientsGrid() {
  const container = document.getElementById("ingredients-container");
  if (!container) return;

  container.innerHTML = "";

  INGREDIENTS_DATA.forEach(categoryGroup => {
    // Create Category Section
    const section = document.createElement("div");
    section.className = "category-section";

    const title = document.createElement("h3");
    title.className = "category-title";
    title.textContent = categoryGroup.category;
    section.appendChild(title);

    const grid = document.createElement("div");
    grid.className = "category-grid";

    categoryGroup.items.forEach(ingredient => {
      // Create Ingredient Card
      const card = document.createElement("div");
      card.className = "ingredient-card";
      card.setAttribute("data-id", ingredient.id);
      card.setAttribute("data-name", ingredient.name);

      card.innerHTML = `
        <div class="card-emoji">${ingredient.emoji}</div>
        <div class="card-name">${ingredient.name}</div>
        <div class="card-checkbox">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
      `;

      card.addEventListener("click", () => handleIngredientClick(card, ingredient));
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

// 6. Handle Card Click Selection Logic
function handleIngredientClick(card, ingredient) {
  const index = selectedIngredients.findIndex(item => item.id === ingredient.id);

  if (index > -1) {
    // Already selected -> remove it
    selectedIngredients.splice(index, 1);
    card.classList.remove("selected");
    playClickSound();
  } else {
    // Trying to select new ingredient
    if (selectedIngredients.length >= 3) {
      // Limit of exactly 3 reached -> trigger shake warning and show toast
      triggerShakeEffect();
      showToast("⚠️ You can select exactly 3 ingredients!", "warning");
      return;
    }
    
    // Add to selection
    selectedIngredients.push(ingredient);
    card.classList.add("selected");
    playClickSound();
  }

  // Update selected counts and active panel
  updateSelectionPanel();
  updateSubmitButton();
}

// 7. Shake Effect for grid container when exceeding count
function triggerShakeEffect() {
  const container = document.getElementById("ingredients-container");
  container.classList.remove("shake");
  void container.offsetWidth; // Trigger reflow to restart animation
  container.classList.add("shake");
}

// 8. Dynamic Toast Notifications
function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toast-container");
  if (!toastContainer) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  // Trigger reveal transition
  setTimeout(() => toast.classList.add("show"), 10);

  // Auto remove after 3.5s
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// 9. Update the Floating Selection Stats & Top Indicator
function updateSelectionPanel() {
  const countSpan = document.getElementById("selected-count");
  const basketIndicator = document.getElementById("active-basket-pills");
  
  if (countSpan) {
    countSpan.textContent = selectedIngredients.length;
  }

  if (basketIndicator) {
    if (selectedIngredients.length === 0) {
      basketIndicator.innerHTML = `<span class="empty-basket-text">Select 3 ingredients below...</span>`;
    } else {
      basketIndicator.innerHTML = selectedIngredients.map(ing => `
        <span class="basket-pill animate-pop">
          <span>${ing.emoji}</span> ${ing.name}
        </span>
      `).join(" ");
    }
  }

  // Visual toggle classes
  const countIndicator = document.getElementById("selection-count-indicator");
  if (countIndicator) {
    if (selectedIngredients.length === 3) {
      countIndicator.classList.add("selection-complete");
    } else {
      countIndicator.classList.remove("selection-complete");
    }
  }
}

// 10. Enable/Disable Search Button
function updateSubmitButton() {
  const btn = document.getElementById("btn-search");
  if (!btn) return;

  if (selectedIngredients.length === 3) {
    btn.removeAttribute("disabled");
    btn.classList.add("active");
    btn.innerHTML = `<span>Find Recipes</span> <span class="search-btn-icon">🔍</span>`;
  } else {
    btn.setAttribute("disabled", "true");
    btn.classList.remove("active");
    btn.innerHTML = `<span>Select ${3 - selectedIngredients.length} More</span>`;
  }
}

// 11. Mocking Click Sound Effects (Haptic Feedback simulation)
function playClickSound() {
  try {
    if (window.AudioContext || window.webkitAudioContext) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(selectedIngredients.length === 3 ? 520 : 380, ctx.currentTime);
      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    }
  } catch (e) {
    // Ignore audio failures if browser blocks context
  }
}

// 12. Setup Event Listeners (Form Search, Modal close, API error simulations)
function setupEventListeners() {
  const btnSearch = document.getElementById("btn-search");
  if (btnSearch) {
    btnSearch.addEventListener("click", searchRecipes);
  }

  // Modal close trigger
  const closeModal = document.getElementById("modal-close");
  if (closeModal) {
    closeModal.addEventListener("click", hideRecipeModal);
  }

  // Click outside modal content to close
  const modal = document.getElementById("recipe-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) hideRecipeModal();
    });
  }

  // Escape key to close modal
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("show")) {
      hideRecipeModal();
    }
  });

  // API Key Manager Save Button
  const btnSaveKey = document.getElementById("btn-save-key");
  if (btnSaveKey) {
    btnSaveKey.addEventListener("click", () => {
      const keyVal = document.getElementById("gemini-api-key").value.trim();
      if (keyVal) {
        apiKey = keyVal;
        localStorage.setItem("GEMINI_API_KEY", keyVal);
        showToast("Gemini API Key saved successfully!", "success");
      } else {
        showToast("Please enter a valid key.", "warning");
      }
    });
  }

  // API Key Manager Clear Button
  const btnClearKey = document.getElementById("btn-clear-key");
  if (btnClearKey) {
    btnClearKey.addEventListener("click", () => {
      apiKey = "";
      localStorage.removeItem("GEMINI_API_KEY");
      document.getElementById("gemini-api-key").value = "";
      showToast("Gemini API Key cleared. Using local database.", "info");
    });
  }

  // API Simulation error toggle button listener
  const apiToggle = document.getElementById("toggle-api-status");
  if (apiToggle) {
    apiToggle.addEventListener("click", () => {
      simulatedApiFailure = !simulatedApiFailure;
      apiToggle.classList.toggle("failed", simulatedApiFailure);
      apiToggle.innerHTML = simulatedApiFailure 
        ? `⚠️ Simulate API Failure: <strong>ON</strong>` 
        : `⚙️ Simulate API Failure: <strong>OFF</strong>`;
      showToast(
        simulatedApiFailure 
          ? "API Failure Mode Active. Next search will trigger error simulation." 
          : "API Status Restored. Searches will function normally.",
        simulatedApiFailure ? "error" : "success"
      );
    });
  }
}

// 13. Smart Search & Matching Core Algorithm
function searchRecipes() {
  if (selectedIngredients.length !== 3) {
    showToast("Please select exactly 3 ingredients first!", "warning");
    return;
  }

  const resultsSection = document.getElementById("results-section");
  const resultsContainer = document.getElementById("results-container");
  
  if (!resultsSection || !resultsContainer) return;

  // Scroll to results section smoothly
  resultsSection.scrollIntoView({ behavior: "smooth" });

  // Show loading indicator
  resultsContainer.innerHTML = `
    <div class="search-loader">
      <div class="spinner"></div>
      <p class="loader-text" id="loader-text">Analyzing your fridge ingredients...</p>
    </div>
  `;

  // 14. Error handling for API Failures or Network Issues
  if (simulatedApiFailure) {
    setTimeout(() => {
      resultsContainer.innerHTML = `
        <div class="error-panel animate-fade-in">
          <div class="error-icon">🔌</div>
          <h3>API Connection Timeout</h3>
          <p>We encountered a simulated network failure while fetching recipes. Please check your network connection and try again.</p>
          <button class="btn btn-retry" onclick="restoreAndSearch()">
            <span>Retry Connection</span>
          </button>
        </div>
      `;
      showToast("Search failed due to simulated API error.", "error");
    }, 800);
    return;
  }

  const selectedNames = selectedIngredients.map(ing => ing.name);

  // If API key is present, use Gemini API
  if (apiKey) {
    const loaderText = document.getElementById("loader-text");
    if (loaderText) {
      loaderText.textContent = "Querying Gemini AI for custom recipes...";
    }

    const promptText = `You are a professional chef. The user has exactly these three ingredients in their fridge: [${selectedNames.join(", ")}]. Generate exactly 3 recipes that can be made using some or all of these three ingredients. You may also use standard pantry staples (water, salt, pepper, butter, olive oil, milk). Return ONLY a JSON array of objects, conforming exactly to the following JSON schema:
[
  {
    "id": 1,
    "name": "Recipe Name",
    "description": "Short description of the recipe",
    "category": "Pasta / Poultry / Vegetarian / etc.",
    "prepTime": "15 mins",
    "cookTime": "20 mins",
    "servings": 2,
    "calories": 500,
    "difficulty": "Easy / Medium / Hard",
    "ingredients": ["Ingredient 1", "Ingredient 2", "Pantry staple"],
    "instructions": ["Step 1 text", "Step 2 text"]
  }
]
Do not wrap your response in markdown code blocks like \`\`\`json. Return only the raw JSON text.`;

    fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: promptText
          }]
        }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    })
    .then(res => {
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      return res.json();
    })
    .then(data => {
      if (!data.candidates || data.candidates.length === 0 || !data.candidates[0].content) {
        throw new Error("Invalid API response format");
      }
      const jsonText = data.candidates[0].content.parts[0].text.trim();
      let recipes = JSON.parse(jsonText);

      if (!Array.isArray(recipes)) {
        if (recipes.recipes && Array.isArray(recipes.recipes)) {
          recipes = recipes.recipes;
        } else {
          throw new Error("Invalid JSON structure from AI model");
        }
      }

      // Sanitize AI outputs
      recipes = recipes.map((recipe, idx) => ({
        id: recipe.id || (idx + 100),
        name: recipe.name || "AI Inspired Dish",
        description: recipe.description || "A delicious custom meal.",
        category: recipe.category || "Custom",
        prepTime: recipe.prepTime || "15 mins",
        cookTime: recipe.cookTime || "15 mins",
        servings: Number(recipe.servings) || 2,
        calories: Number(recipe.calories) || 400,
        difficulty: recipe.difficulty || "Easy",
        ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients : [],
        instructions: Array.isArray(recipe.instructions) ? recipe.instructions : ["Mix ingredients and cook to taste."]
      }));

      // Compute local match details for rendering
      const matchedRecipes = recipes.map(recipe => {
        const matchDetails = matchIngredients(recipe.ingredients, selectedNames);
        return {
          ...recipe,
          matchCount: matchDetails.matchCount,
          matchedItems: matchDetails.matchedItems,
          missingItems: matchDetails.missingItems,
          matchRate: Math.round((matchDetails.matchCount / 3) * 100)
        };
      });

      renderRecipeResults(matchedRecipes, selectedNames);
    })
    .catch(err => {
      console.warn("Gemini API call failed, falling back to local database:", err);
      showToast("Gemini AI failed. Using local database fallback...", "warning");
      // Fallback to local
      setTimeout(() => {
        searchLocalDatabase(selectedNames);
      }, 500);
    });
  } else {
    // No API key configured -> immediately run local matching engine
    setTimeout(() => {
      searchLocalDatabase(selectedNames);
    }, 800);
  }
}

// 14. Local Database Search Fallback
function searchLocalDatabase(selectedNames) {
  const matchedRecipes = RECIPES_DATABASE.map(recipe => {
    const matchDetails = matchIngredients(recipe.ingredients, selectedNames);
    return {
      ...recipe,
      matchCount: matchDetails.matchCount,
      matchedItems: matchDetails.matchedItems,
      missingItems: matchDetails.missingItems,
      matchRate: Math.round((matchDetails.matchCount / 3) * 100)
    };
  })
  .filter(recipe => recipe.matchCount > 0)
  .sort((a, b) => {
    if (b.matchCount !== a.matchCount) {
      return b.matchCount - a.matchCount;
    }
    return a.missingItems.length - b.missingItems.length;
  });

  renderRecipeResults(matchedRecipes, selectedNames);
}

// Global scope shortcut to retry after API failure
window.restoreAndSearch = () => {
  simulatedApiFailure = false;
  const apiToggle = document.getElementById("toggle-api-status");
  if (apiToggle) {
    apiToggle.classList.remove("failed");
    apiToggle.innerHTML = `⚙️ Simulate API Failure: <strong>OFF</strong>`;
  }
  searchRecipes();
};

// 15. Intersection Math logic (Exact matcher)
function matchIngredients(recipeIngredients, selectedNames) {
  const matchedItems = [];
  const missingItems = [];

  recipeIngredients.forEach(item => {
    const isMatched = selectedNames.some(sel => sel.toLowerCase() === item.toLowerCase());
    if (isMatched) {
      matchedItems.push(item);
    } else {
      missingItems.push(item);
    }
  });

  return {
    matchedItems,
    missingItems,
    matchCount: matchedItems.length
  };
}

// 16. Render Recipe Cards into Grid
function renderRecipeResults(recipes, selectedNames) {
  const resultsContainer = document.getElementById("results-container");
  if (!resultsContainer) return;

  resultsContainer.innerHTML = "";

  // Handle case where NO recipes match
  if (recipes.length === 0) {
    resultsContainer.innerHTML = `
      <div class="no-results animate-fade-in">
        <div class="empty-plate-icon">🍽️</div>
        <h3>No matches found in your fridge</h3>
        <p>We couldn't find a recipe that matches your selected combination of ingredients: <strong>${selectedNames.join(", ")}</strong>.</p>
        <p class="suggestion-tip">💡 Tip: Try combining a protein (like Chicken or Eggs) with basic aromatics (like Garlic, Onion) or common carbs (Pasta, Rice).</p>
      </div>
    `;
    showToast("No matching recipes found.", "info");
    return;
  }

  // Create cards for each recipe
  recipes.forEach((recipe, idx) => {
    const card = document.createElement("div");
    card.className = "recipe-card animate-fade-in";
    card.style.animationDelay = `${idx * 0.1}s`;

    // Match type tags
    let matchBadgeClass = "badge-partial";
    let matchText = `Matches ${recipe.matchCount}/3 ingredients`;
    
    if (recipe.matchCount === 3) {
      matchBadgeClass = "badge-perfect";
      matchText = "⭐ Perfect Match (3/3)";
    } else if (recipe.matchCount === 2) {
      matchBadgeClass = "badge-good";
      matchText = "👍 Great Match (2/3)";
    }

    card.innerHTML = `
      <div class="recipe-card-header">
        <span class="recipe-match-badge ${matchBadgeClass}">${matchText}</span>
        <span class="recipe-category-tag">${recipe.category}</span>
      </div>
      
      <h3 class="recipe-card-title">${recipe.name}</h3>
      <p class="recipe-card-desc">${recipe.description}</p>
      
      <div class="recipe-meta-row">
        <div class="meta-item">⏱️ <span>${recipe.prepTime} prep</span></div>
        <div class="meta-item">🔥 <span>${recipe.calories} kcal</span></div>
        <div class="meta-item">📊 <span>${recipe.difficulty}</span></div>
      </div>

      <div class="recipe-card-ingredients">
        <h4>Ingredient Match:</h4>
        <div class="ingredient-match-summary">
          ${recipe.matchedItems.map(item => `<span class="ing-match-tag matched">✅ ${item}</span>`).join("")}
          ${recipe.missingItems.map(item => `<span class="ing-match-tag missing">➕ ${item}</span>`).join("")}
        </div>
      </div>

      <button class="btn btn-view-recipe" onclick="viewRecipeDetails(${recipe.id}, ${recipe.matchCount})">
        <span>View Cooking Steps</span>
        <span class="btn-arrow">→</span>
      </button>
    `;

    resultsContainer.appendChild(card);
  });

  showToast(`Found ${recipes.length} matching recipes!`, "success");
}

// 17. Open Recipe Steps Modal
window.viewRecipeDetails = (recipeId, matchCount) => {
  const recipe = RECIPES_DATABASE.find(r => r.id === recipeId);
  if (!recipe) return;

  const modal = document.getElementById("recipe-modal");
  const modalBody = document.getElementById("modal-recipe-details");
  if (!modal || !modalBody) return;

  // Selected names flat list
  const selectedNames = selectedIngredients.map(ing => ing.name.toLowerCase());

  // Render modal content
  modalBody.innerHTML = `
    <div class="modal-recipe-header">
      <div class="modal-title-row">
        <h2>${recipe.name}</h2>
        <span class="recipe-category-tag">${recipe.category}</span>
      </div>
      <p class="recipe-desc-large">${recipe.description}</p>
      
      <div class="modal-stats-grid">
        <div class="stat-box">
          <span class="stat-icon">⏱️</span>
          <div class="stat-info">
            <span class="stat-value">${recipe.prepTime}</span>
            <span class="stat-label">Prep Time</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">🍳</span>
          <div class="stat-info">
            <span class="stat-value">${recipe.cookTime}</span>
            <span class="stat-label">Cook Time</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">👥</span>
          <div class="stat-info">
            <span class="stat-value">${recipe.servings}</span>
            <span class="stat-label">Servings</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">🔥</span>
          <div class="stat-info">
            <span class="stat-value">${recipe.calories}</span>
            <span class="stat-label">Calories</span>
          </div>
        </div>
        <div class="stat-box">
          <span class="stat-icon">📊</span>
          <div class="stat-info">
            <span class="stat-value">${recipe.difficulty}</span>
            <span class="stat-label">Difficulty</span>
          </div>
        </div>
      </div>
    </div>

    <div class="modal-ingredients-section">
      <h3>Ingredients Checklist</h3>
      <p class="section-subtitle">Confirm you have all items. Pantry staples (water, oil, salt, pepper) are assumed.</p>
      <div class="ingredients-split-list">
        ${recipe.ingredients.map(ing => {
          const isMatched = selectedNames.includes(ing.toLowerCase());
          return `
            <div class="modal-ing-check-item ${isMatched ? 'have' : 'need'}">
              <span class="check-icon">${isMatched ? '✓' : '＋'}</span>
              <span class="ing-name">${ing}</span>
              <span class="status-badge">${isMatched ? 'In Fridge' : 'Needed'}</span>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="modal-instructions-section">
      <h3>Step-by-Step Cooking Guide</h3>
      <p class="section-subtitle">Tap each step to tick it off as you cook!</p>
      <div class="instructions-list">
        ${recipe.instructions.map((step, idx) => `
          <div class="instruction-step-item" onclick="toggleInstructionStep(this)">
            <div class="step-number">${idx + 1}</div>
            <div class="step-text">${step}</div>
            <div class="step-check-circle"></div>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  // Show modal
  modal.classList.add("show");
  document.body.style.overflow = "hidden"; // Prevent body scrolling
};

// 18. Close Recipe Steps Modal
function hideRecipeModal() {
  const modal = document.getElementById("recipe-modal");
  if (!modal) return;

  modal.classList.remove("show");
  document.body.style.overflow = ""; // Restore body scrolling
}

// 19. Interactive Instruction Step Checklist toggle
window.toggleInstructionStep = (elem) => {
  elem.classList.toggle("completed");
  
  // Play subtle sound feedback
  try {
    if (window.AudioContext || window.webkitAudioContext) {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const isCompleted = elem.classList.contains("completed");
      osc.type = "sine";
      osc.frequency.setValueAtTime(isCompleted ? 600 : 300, ctx.currentTime);
      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + 0.15);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    }
  } catch (e) {}

  // Check if all steps in current modal are completed
  const allSteps = elem.parentElement.querySelectorAll(".instruction-step-item");
  const completedSteps = elem.parentElement.querySelectorAll(".instruction-step-item.completed");
  
  if (allSteps.length === completedSteps.length && allSteps.length > 0) {
    showToast("🎉 All steps checked! Enjoy your meal!", "success");
    triggerConfettiEffect();
  }
};

// 20. Sparkly Micro-Confetti animation when recipe is fully checked
function triggerConfettiEffect() {
  const modal = document.getElementById("recipe-modal");
  if (!modal) return;

  // Render tiny colored confetti squares floating across the screen
  for (let i = 0; i < 40; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti-particle";
    confetti.style.left = `${50 + (Math.random() * 40 - 20)}%`;
    confetti.style.top = `${50 + (Math.random() * 40 - 20)}%`;
    confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 90%, 60%)`;
    confetti.style.setProperty("--tx", `${(Math.random() * 300 - 150)}px`);
    confetti.style.setProperty("--ty", `${(Math.random() * 300 - 150)}px`);
    confetti.style.setProperty("--rot", `${(Math.random() * 360)}deg`);
    
    modal.appendChild(confetti);

    // Auto remove particle
    setTimeout(() => confetti.remove(), 1000);
  }
}
