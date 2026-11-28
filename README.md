# Fridge Hero - Smart Recipe Discoverer

Fridge Hero is a responsive, modern web application designed to help users discover delicious meals using ingredients they already have in their fridge. It features a premium glassmorphic dark-mode interface, a smart ingredient matching engine, and interactive step-by-step cooking checklists.

## Screenshots

### Ingredient selection

![Fridge Hero ingredient selection](ingredient-selection.png)

### Matching dishes

![Matching dishes for selected ingredients](matching-dishes.png)

### Gemini API key setting

![Gemini API key setting](gemini-api-key-setting.png)

## Features

- **Intuitive Selection**: Interactive grid of 24 ingredients grouped by category (Proteins, Vegetables, Carbs, and Pantry/Dairy) with custom emojis.
- **Strict Validation**: Limits selections to exactly 3 ingredients, prompting the user with a haptic/visual shake warning and toast notifications if they exceed the count.
- **Smart Matching Engine**: 
  - Searches a curated local database of 20 detailed recipes.
  - Computes and displays matches dynamically.
  - Sorts matching results by match quality: **Perfect Matches (3/3)** first, followed by **Great Matches (2/3)**, then **Partial Matches (1/3)**.
  - Highlights what ingredients you have (checked in green) and what you still need to get (marked in red).
- **Interactive Cooking Mode**: 
  - Click on any recipe to open a detailed modal overlay containing preparation statistics (prep time, cook time, difficulty, calories, servings).
  - Interactive recipe checklists where you can check off ingredients.
  - Interactive step-by-step cooking guide where you click steps to tick them off as you complete them, with visual strikethroughs.
  - Sparkly visual confetti celebration when all steps are successfully completed!
- **Error & Network Simulators**: Includes a developer toggle to simulate API failures and network connection timeouts to verify the application's robust error-handling states.
- **Responsive Layout**: Designed with a fluid CSS grid and flexbox that scales down beautifully from widescreen monitors to smartphones.

## Project Structure

```
.
├── index.html                  # Main HTML layout
├── styles.css                  # Responsive app styling
├── script.js                   # Recipe matching, UI, and Gemini integration
├── README.md                   # Project guide and screenshots
├── .gitignore                  # Excludes local and generated files
├── ingredient-selection.png    # Ingredient picker screenshot
├── matching-dishes.png         # Matching dishes screenshot
└── gemini-api-key-setting.png  # API key field screenshot
```

## How to Run

### Option 1: Direct File Launch
No installation, node dependencies, or build servers are required! Simply double-click **`index.html`** or drag-and-drop it into any modern web browser.

### Option 2: Local HTTP Server
If you want to run it via an HTTP server (recommended for smoother transitions and console logs):
1. Open a terminal in this project directory.
2. Run the built-in python server:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## Predefined Ingredients List

The application features 24 popular ingredients:
- **Proteins**: Chicken, Beef, Eggs, Tofu, Salmon
- **Vegetables**: Tomato, Spinach, Onion, Garlic, Bell Pepper, Broccoli, Potato, Carrot
- **Carbs & Grains**: Rice, Pasta, Bread, Noodles
- **Pantry & Dairy**: Cheese, Butter, Milk, Olive Oil, Soy Sauce, Honey, Lemon

## Gemini API key

Gemini is optional; without a key, the app uses its built-in recipe database. Enter your own key in the app and select **Save** to store it in that browser's local storage. The browser sends requests directly to Gemini, so a key used in a public website is visible to that user. Never commit a real API key or publish one in the source. Use a restricted key with usage limits, and avoid saving it on a shared device.

## Technical Details

- **HTML5 Elements**: Structured using semantic, accessible tags (`<header>`, `<main>`, `<section>`, `<article>`, `<button>`).
- **CSS Grid & Variables**: Responsive layout grids are managed globally via responsive CSS variables. Flexbox is used for details alignment.
- **Glassmorphic Glass Styling**: Accomplished via CSS `backdrop-filter: blur(12px)` and translucent borders.
- **Interactive Sound Synthesis**: Simulates physical button clicks and cooking steps checklist completion using the browser's native Web Audio API (creating sine-wave oscillations on-the-fly) without needing external audio files.
- **Confetti Engine**: Renders dynamic `div` elements with parameterized floating translations to simulate a physical celebration.
- **API Simulation Modes**: Enables manual verification of graceful fallback designs under network timeouts.

## Publish with GitHub Pages

Upload the project files to the root of a GitHub repository. In the repository's Pages settings, choose the `main` branch and `/ (root)` as the publishing source. The site entry point is `index.html`.
