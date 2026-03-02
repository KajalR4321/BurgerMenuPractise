# 🍔 Responsive Burger Menu System

A lightweight, accessible, and high-performance navigation system designed for modern web applications. This project demonstrates the "Proper Way" to handle mobile navigation using **HTML, CSS, and Vanilla JavaScript**.

---

## 🛠️ Technical Implementation

| Technology | Usage |
| :--- | :--- |
| **HTML5** | Semantic `<nav>` and `<button>` elements with ARIA attributes. |
| **CSS3** | Flexbox for alignment and **CSS Transitions** for smooth sliding. |
| **JavaScript** | State management to toggle active classes and prevent "scroll-bleed." |

---

## ✨ Key Features

### 1. Seamless Slide-In Animation
The menu utilizes CSS `transform: translateX()` for GPU-accelerated performance, ensuring a buttery-smooth 60fps animation when opening.



### 2. State-Driven UI
Unlike basic hover menus, this system uses a JavaScript-toggled `.active` class. 
* **Interaction:** Clicking the burger icon transforms the "hamburger" lines into an "X" icon.
* **UX:** When the menu is open, the background body scroll is locked (`overflow: hidden`) to keep the user focused on navigation.

### 3. Accessible Design (A11y)
The menu is built with accessibility in mind:
* Uses the `<button>` tag for keyboard tab indexing.
* Includes `aria-label="Toggle Menu"` for screen readers.

---

## 🌪️ Animation Logic

Instead of changing the `left` or `right` properties (which causes browser "reflow"), I used the `transform` property. 



**Why it matters:**
* **Reflow:** Changing `left: 0` makes the browser recalculate the entire layout.
* **Transform:** `translateX(0)` happens on the compositor layer, making it significantly faster and smoother on mobile devices.

---

## 📂 Project Structure

```text
├── index.html       # Semantic navigation structure
├── style.css        # Animations & Responsive Media Queries
└── script.js       # Toggle logic & Scroll locking
