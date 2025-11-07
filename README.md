# 🚀 TravelSafe UI (React + Vite)

This project is built using **React + Vite**, styled with **TailwindCSS**, animated with **Framer Motion**, and uses **Lucide React** icons.

---

## 🧩 Prerequisites

Make sure you have **Node.js (v16 or above)** and **npm** installed.

---

## ⚙️ Installation & Setup

### 1️⃣ Create a new Vite React app

```bash
npm create vite@latest travelsafe -- --template react
cd travelsafe
```

### 2️⃣ Install dependencies

```bash
npm install
npm install framer-motion lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## 🎨 Configure TailwindCSS

Edit your **`tailwind.config.js`** like this:

```js
export default {
   content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
   theme: {
      extend: {},
   },
   plugins: [],
};
```

Then open **`src/index.css`** and replace everything with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 📁 File Structure

```
travelsafe/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   └── TravelSafetyHero.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── package.json
└── vite.config.js
```

---

## ▶️ Run the Development Server

```bash
npm run dev
```

Visit the local URL (usually [http://localhost:5173](http://localhost:5173)) to see your app running.

---

## 📦 Build for Production

```bash
npm run build
```

---

## 🧰 Packages Used

| Purpose            | Package                                  | Description                    |
| ------------------ | ---------------------------------------- | ------------------------------ |
| ⚛️ React Framework | `react`, `react-dom`, `vite`             | Core setup                     |
| 🎨 Styling         | `tailwindcss`, `postcss`, `autoprefixer` | Utility-first CSS              |
| ✨ Animations      | `framer-motion`                          | Smooth component animations    |
| 🔣 Icons           | `lucide-react`                           | Beautiful open-source icon set |

---

## ✅ Features

-  Responsive Navbar with smooth scroll detection
-  Animated Hero Section with gradient background
-  Modern, mobile-first UI
-  Fully customizable with TailwindCSS

---

**Enjoy building with TravelSafe UI!**
