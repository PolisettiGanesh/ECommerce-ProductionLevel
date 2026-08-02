# Day 1 — Setup: React + Tailwind CSS

Today we set up a brand-new frontend project using **React**, **Vite** (the tool that runs and builds it), and **Tailwind CSS** (for styling). We also created the folder structure that we will use for the whole project.

> Think of this like building a house: today we poured the foundation and drew lines for where each room goes. The rooms are empty for now — that's OK. We fill them in as we build features.

---

## How to run the app

```bash
npm run dev
```

- This starts a **dev server** (a little program that shows your app in the browser).
- Open the link it prints (usually `http://localhost:5173`).
- While it's running, every time you save a file, the page **updates instantly** (this is called *Hot Reload*). No need to refresh manually!

---

## What is React?

React is a JavaScript library for building **user interfaces** (what you see and click on screen).

- Instead of writing the whole page in one big chunk, React lets you build **small pieces** called *components*.
- Each component is like a Lego brick. You snap bricks together to build a whole page.
- React keeps everything fast by only updating the parts of the screen that actually change.

---

## What is Tailwind CSS?

Tailwind is a way to style your app **without writing a separate CSS file**.

- Instead of naming colors and sizes yourself, you use **ready-made classes** directly on your elements.
- Example: `text-green-600` makes text green, `min-h-screen` makes something at least as tall as your screen, `bg-gray-50` gives a light gray background.
- Because you write these right in your JSX, your code is compact and you don't need to jump between files.

---

## What is Vite?

Vite is the **toolbox** that:
- Runs your app while you develop (`npm run dev`).
- Turns your React code into a ready-to-ship website when you build (`npm run build`).
- It's very fast, which is why it's the modern default choice.

---

## The `src` folder structure (this is the important part!)

All your real code lives inside the `src` folder. We created **9 empty folders** inside it. Here's what each one is for — in kid-level terms.

### 📁 `assets`
**Anything that is a file, not code.** This is a "storage room" for static stuff like:
- Images (`logo.png`, `apple.jpg`)
- Icons
- Fonts
- Anything else you want to show but didn't write yourself

**Rule of thumb:** if you can't read it like text and you just "view" it, it probably goes here.

### 📁 `components`
**Small, reusable Lego bricks.** These are the tiny pieces of your screen that you reuse in lots of places. Examples:
- A `Button` (used everywhere)
- A `Navbar` (the top menu bar)
- A `ProductCard` (the little card that shows one product, like an apple)
- A `Footer`

**Rule of thumb:** if you use the same piece of UI more than once, make it a component here. One component = one small file.

### 📁 `pages`
**The big full screens of your app.** A *page* is a whole view that fills the browser window. Examples:
- `HomePage` (the main screen)
- `LoginPage` (where you sign in)
- `CartPage` (your shopping cart)
- `ProductPage` (one product's details)

**Rule of thumb:** each clickable tab/menu item usually leads to a page. Pages are built by **combining many components** from the `components` folder.

### 📁 `layouts`
**The shared skeleton/shell around your pages.** Think of it as the frame of the house that all rooms share. Examples:
- A layout that always shows the **Navbar** on top and **Footer** on bottom, with the page content in the middle.
- So you only write the Navbar + Footer once, and every page slots into the middle.

**Rule of thumb:** the parts that are the same on *every* page live here.

### 📁 `context`
**A global "sticky note" for sharing data everywhere.** Normally each component has its own data and keeps it to itself. But sometimes *lots* of components need the same data — like:
- Is the user logged in?
- What's in the shopping cart?
- What theme/color mode is on (light/dark)?

Context is React's built-in way to share such data without passing it manually through every layer.

**Rule of thumb:** use this for data that the **whole app** needs to know.

### 📁 `routes`
**The map of your app.** Routes tell React "when the URL is `/cart`, show the CartPage." This is where we set up things like React Router. Examples:
- `/` → HomePage
- `/login` → LoginPage
- `/cart` → CartPage
- `/product/:id` → ProductPage (the `:id` means "any specific product")

**Rule of thumb:** every URL your app can be visited at is described here.

### 📁 `services`
**The "mail room" — talking to the backend.** In a full-stack app (frontend + backend), the frontend needs to ask the backend for data (like the list of products, or to log in). Those requests are called **API calls**. Services are the files that make those calls. Examples:
- `authService.js` (handles login/signup)
- `productService.js` (fetches the product list)
- `cartService.js` (fetches and updates the cart)

**Rule of thumb:** if your code talks to the internet/backend, that logic lives here.

### 📁 `utils`
**Tiny helper tools with no "home."** These are small functions you use in many places but don't belong to any one screen. Examples:
- `formatCurrency` → turns `9.5` into `₹9.50`
- `calculateDiscount` → works out sale prices
- `validators` → check if an email looks valid

**Rule of thumb:** a small function that does one thing and is used in lots of places = a util.

### 📁 `hooks`
**Reusable "superpowers" for components.** A *hook* is a function that lets a component use React features (like remembering data or running code at the right time). Custom hooks are hooks *you* write to reuse logic. Examples:
- `useCart` → gives any component the cart data and add/remove actions
- `useFetch` → fetches data and gives you loading/error/result
- `useAuth` → tells you if someone is logged in

**Rule of thumb:** if you find yourself copying the same logic between components, turn it into a hook.

---

## Quick summary — "where does it go?"

| I have a…                | It goes in…        |
|--------------------------|--------------------|
| Picture / icon / font    | `assets`           |
| Small reusable UI piece  | `components`       |
| Whole screen             | `pages`            |
| Shared page frame        | `layouts`          |
| Global shared data       | `context`          |
| URL → page link          | `routes`           |
| Call to the backend      | `services`         |
| Tiny helper function     | `utils`            |
| Reusable logic/superpower| `hooks`            |

---

## The files already in `src`

- **`main.jsx`** — the "front door." It starts React and mounts your app into the page.
- **`App.jsx`** — the root component. Everything else hangs off this one. Right now it shows a little welcome card.
- **`index.css`** — where Tailwind is loaded (`@import "tailwindcss";`). Global styles go here too.

---

## What's next?

The folders are empty — that's exactly what we wanted for Day 1. On future days we'll start filling them:
1. **Day 2:** Set up routing (`routes/`) so clicking links changes pages.
2. **Day 3:** Build reusable components like `Navbar` and `ProductCard`.
3. **Day 4:** Connect to the backend using `services/`.
4. And so on, room by room. 🏠

---
---

# Day 1 (part 2) — Two new tools: lucide-react + react-router-dom

Before we look at the Signup page, we installed two extra packages. Here's what they do in plain English.

## 🎯 `lucide-react` — ready-made icons

`lucide-react` is a big collection of **free icons** you can drop straight into your app. Instead of downloading a tiny image file for every icon, you just import the icon as a component.

**Example — the search icon:**
```jsx
import { Search } from "lucide-react";

<Search size={20} className="text-gray-500" />
```

- `Search` is the icon.
- `size={20}` sets how big it is (20 pixels).
- `className` lets you color/resize it with Tailwind, just like any other element.

**Why it's useful:** You get hundreds of icons (cart, user, magnifying glass, heart, arrow…) with zero image files. It's used in `Navbar.jsx` for the cart, search, and profile icons.

## 🧭 `react-router-dom` — navigating between pages

A real website has more than one screen. `react-router-dom` is the library that connects **URLs to pages**.

**Key pieces you're already using:**

- **`BrowserRouter`** (in `main.jsx`) — wraps your whole app and "turns on" routing. Think of it as the GPS that tracks which page you're on.
- **`NavLink`** (in `Navbar.jsx`) — like a link (`<a>`), but it also knows "am I the active page right now?" so you can highlight it.
  - Example: `<NavLink to="/">Home</NavLink>` — when the URL is `/`, "Home" gets highlighted.

**Where routes live:** the `routes/` folder (see the folder table above). Right now `App.jsx` just shows the Signup page directly — we'll wire up real routes on a future day.

---

# 📄 The Signup Page — full breakdown (beginner friendly)

This is the file: `src/pages/Signup.jsx`. It's the "Create Account" screen — what someone sees to make a new account. Let's zoom way in.

## The big picture

The page is built like **a box inside a box inside a box**:

```
┌─────────────────────────────────────────────┐
│  min-h-screen  (whole screen, dark bg)       │
│  ┌───────────────────────────────────────┐  │
│  │  max-w-md  (the white "card" box)     │  │
│  │  ┌─────────────────────────────────┐  │  │
│  │  │  form  (holds all the inputs)   │  │  │
│  │  │  - Full Name input              │  │  │
│  │  │  - Email input                  │  │  │
│  │  │  - Password input               │  │  │
│  │  │  - Confirm Password input       │  │  │
│  │  │  - Terms checkbox               │  │  │
│  │  │  - "Create Account" button      │  │  │
│  │  └─────────────────────────────────┘  │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

There are **3 layers**:
1. **Outer layer** (`min-h-screen`) — fills the entire screen and centers everything.
2. **Card layer** (`max-w-md`) — the visible box that holds the form.
3. **Form layer** — the 6 fields + the button inside.

## Flowchart — what the user sees & does

```
        START: User opens the Signup page
                  │
                  ▼
   ┌──────────────────────────────────┐
   │  Full dark background fills the  │
   │  whole screen (slate-950)        │
   └──────────────────────────────────┘
                  │
                  ▼
   ┌──────────────────────────────────┐
   │  A card box floats in the center │
   │  (slate-900, rounded, shadow)    │
   └──────────────────────────────────┘
                  │
                  ▼
   ┌──────────────────────────────────┐
   │  "Create Account" heading (amber)│
   │  + tagline "Join us..."          │
   └──────────────────────────────────┘
                  │
                  ▼
   ┌──────────────────────────────────┐
   │  User types Full Name            │──┐
   │  User types Email                │  │
   │  User types Password             │  │  (4 inputs,
   │  User types Confirm Password     │  │   one on top of
   └──────────────────────────────────┘  │   the other)
                  │                      │
                  ▼                      │
   ┌──────────────────────────────────┐  │
   │  User checks the Terms box       │◄─┘
   └──────────────────────────────────┘
                  │
                  ▼
   ┌──────────────────────────────────┐
   │  User clicks "Create Account"    │
   └──────────────────────────────────┘
                  │
                  ▼
        END (for now — real sign-up
        logic connects on a later day)
```

## Flowchart — the layout (how it's positioned)

```
    OUTER: min-h-screen  flex items-center justify-center
      │  (screen-height, flexbox, centered horizontally & vertically)
      ▼
    CARD: w-full max-w-md ... p-8
      │  (max 28rem wide, padding around the inside)
      ▼
    HEADING + tagline  (text-center, so text is centered)
      │
      ▼
    FORM: space-y-4
      │  (gap of 1rem between each input group)
      ▼
    EACH INPUT: w-full px-4 py-3 ... rounded-lg
      │  (full width, inner padding, rounded corners)
      ▼
    CHECKBOX row: flex items-center gap-2
      │  (checkbox + label sit side by side)
      ▼
    BUTTON: w-full ... hover:bg-amber-400 transition
      │  (full width, color changes on hover)
      ▼
    BOTTOM text: "Already have an account? Login"
```

---

# ✨ Every Tailwind class in Signup.jsx — explained practically

We'll go top to bottom, exactly in the order the code uses them. For each one: **what it means** (in kid words) + **what it does here** (practical).

## The outer wrapper
```jsx
<div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `min-h-screen` | "at least as tall as the whole screen" | The dark background covers the full height of the browser window, even on short pages. |
| `bg-slate-950` | "paint this with the darkest slate color" | A very dark blue-gray background (near black). `slate` is a gray-blue family; `950` is the darkest shade. |
| `flex` | "turn this into a flexible box that arranges children in a row" | Starts *flexbox* layout mode so we can center things. |
| `items-center` | "align children in the middle, top-to-bottom" | Centers the card **vertically** (up/down). |
| `justify-center` | "align children in the middle, left-to-right" | Centers the card **horizontally** (left/right). |
| `px-4` | "add padding on left and right" (`px` = padding x = horizontal) | Adds breathing room so the card doesn't touch screen edges on small phones. |

## The card box
```jsx
<div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-xl p-8 shadow-lg">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `w-full` | "take 100% of the width available" | The card stretches full width by default. |
| `max-w-md` | "but never wider than `md` (28rem = 448px)" | This is the magic centering trick: full width **but capped** at a nice readable size, so the form doesn't look silly on big screens. |
| `bg-slate-900` | "paint with slate shade 900" | A slightly lighter dark gray than the background (`950`), so the card stands out from the page. |
| `border` | "give it a 1px outline" | Draws a thin line around the card. |
| `border-slate-700` | "make that outline slate-700" | The outline is a medium gray, subtle against the card. |
| `rounded-xl` | "round the corners a lot" | Soft, friendly rounded corners on the card. |
| `p-8` | "padding all around = 2rem" | Space inside the card so text isn't touching the edges. |
| `shadow-lg` | "a large soft shadow behind it" | The card looks like it's floating above the dark background. |

## The heading
```jsx
<h2 className="text-3xl font-bold text-center text-amber-500 mb-2">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `text-3xl` | "extra large text" | A big 30px heading. |
| `font-bold` | "thick, bold letters" | Makes "Create Account" heavy/eye-catching. |
| `text-center` | "center the text" | The heading sits in the middle of the card. |
| `text-amber-500` | "amber/golden color" | A warm yellow-orange — the accent color of this form (matches the button). |
| `mb-2` | "margin at the bottom = 0.5rem" | Small gap between the heading and the tagline below it. |

## The tagline
```jsx
<p className="text-center text-gray-400 mb-6">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `text-center` | "center the text" | Centers "Join us and start shopping today!". |
| `text-gray-400` | "light gray text" | A soft, secondary gray (less important than the heading). |
| `mb-6` | "margin at the bottom = 1.5rem" | A bigger gap before the form starts. |

## The form + labels
```jsx
<form className="space-y-4">
...
<label className="block text-sm mb-2 text-gray-300">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `space-y-4` | "add 1rem vertical gap between each child" | Puts even spacing between every input group so the form looks neat. |
| `block` | "make this element take its own full line" | The label sits on its own line, above the input. |
| `text-sm` | "small text" | Labels are a comfortable small size. |
| `mb-2` | "margin at the bottom = 0.5rem" | Gap between the label and its input below. |
| `text-gray-300` | "lighter gray text" | Labels are visible but not as bright as the typed text. |

## The inputs (all 4 use the same classes)
```jsx
<input className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-amber-500" />
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `w-full` | "take the full width" | Each input stretches across the card. |
| `px-4` / `py-3` | "padding left-right 1rem / top-bottom 0.75rem" | Makes the input tall and roomy — easy to click and type. |
| `rounded-lg` | "rounded corners (large)" | Soft corners on the input boxes. |
| `bg-slate-800` | "slate-800 background" | The inputs are a slightly lighter dark gray than the card, so they look like "holes" to type in. |
| `border` | "1px outline" | A thin edge around each input. |
| `border-slate-600` | "border color slate-600" | The outline is a medium gray. |
| `text-white` | "white text" | Whatever the user types appears in white (readable on dark). |
| `focus:outline-none` | "when focused, remove the default outline" | `focus:` = "only while this box is selected/clicked". Removes the browser's ugly default blue outline. |
| `focus:ring-2` | "when focused, draw a 2px ring" | Adds a nice colored ring around the selected input. |
| `focus:ring-amber-500` | "make that ring amber" | The ring matches the accent color — a clear visual "you're typing here". |

## The checkbox row
```jsx
<div className="flex items-center gap-2">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `flex` | "flexbox, children in a row" | Puts the checkbox and its label side by side. |
| `items-center` | "vertically center the children" | Aligns the tiny checkbox with the middle of the label text. |
| `gap-2` | "gap of 0.5rem between children" | Small space between the checkbox and the words. |

```jsx
<label className="text-sm text-gray-400">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `text-sm` | "small text" | The "I agree to the Terms & Conditions" text is small. |
| `text-gray-400` | "light gray text" | It's a secondary, softer line. |

## The button
```jsx
<button className="w-full bg-amber-500 text-black font-semibold py-3 rounded-lg hover:bg-amber-400 transition">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `w-full` | "full width" | The button stretches across the whole form. |
| `bg-amber-500` | "amber background" | A bright gold button — the main action color. |
| `text-black` | "black text" | Dark text on the gold (good contrast). |
| `font-semibold` | "semi-bold text" | Slightly thick lettering on "Create Account". |
| `py-3` | "padding top-bottom 0.75rem" | Makes the button tall and easy to tap. |
| `rounded-lg` | "rounded corners" | Soft corners matching the inputs. |
| `hover:bg-amber-400` | "on hover, turn lighter amber" | When the mouse is over the button it gets a shade lighter — feedback it's clickable. |
| `transition` | "animate changes smoothly" | The hover color change fades in smoothly instead of jumping. |

## The bottom "Login" link
```jsx
<p className="text-center text-gray-400 mt-6">
<a href="/login" className="text-amber-500 hover:underline">
```

| Class | Kid meaning | Practical effect here |
|-------|-------------|-----------------------|
| `text-center` | "center the text" | Centers the whole line. |
| `text-gray-400` | "light gray text" | The "Already have an account?" part is soft gray. |
| `mt-6` | "margin at the top = 1.5rem" | Pushes the line down below the button. |
| `text-amber-500` | "amber text" | "Login" is the accent color so it stands out. |
| `hover:underline` | "on hover, underline it" | Moving the mouse over "Login" underlines it — classic "this is a link" hint. |

---

# 🧠 Quick memory helper for the color numbers

Tailwind shades go **dark → light** as the number rises, but **950 is the darkest** (opposite of what you'd guess!):

```
slate-950   darkest (page background)
slate-900   card background
slate-800   input background
slate-700   card border
slate-600   input border
```
So the boxes "step down" in brightness like stairs. Remembering this one trick helps you read any Tailwind color instantly. 🎨
