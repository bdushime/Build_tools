# 🚀 Developer Dashboard

A lightweight, modern web application that serves as a curated hub for developer resources, documentation, and tools. 

This project was built to demonstrate proficiency in configuring and managing modern frontend development workflows, build automation, and code-quality enforcement.

## ✨ Features

- **Modern & Responsive UI**: Built with HTML, CSS (Custom Properties), and Vanilla JavaScript.
- **Dynamic Search Filtering**: Instantly filter resources by name, category, or description.
- **Optimized Build Process**: Bundled and minified for production delivery in milliseconds.
- **Strict Code Quality**: Fully typed formatting and logical bug prevention.

## 🛠️ Tech Stack & Tooling

- **Vite**: Lightning-fast local development server and production bundler.
- **ESLint**: Linter configured to enforce strict code quality and catch errors.
- **Prettier**: Code formatter ensuring consistent stylistic rules across the codebase.
- **npm**: Package manager handling project dependencies and workflow scripts.

## 📂 Project Structure

```text
developer-dashboard/
├── public/                 # Static assets that don't need processing
│   └── favicon.svg         
├── src/                    # Source code directory
│   ├── assets/             # Images, fonts, etc.
│   ├── main.js             # Main application logic and dynamic rendering
│   └── style.css           # Global stylesheets
├── .eslintrc.json          # ESLint configuration rules
├── .prettierrc             # Prettier formatting rules
├── .prettierignore         # Prettier ignore list
├── index.html              # Entry point of the dashboard
├── package.json            # npm configuration and scripts
├── package-lock.json       # Dependency tree lockfile
├── reflection.md           # Developer context and performance reflection
└── vite.config.js          # Vite build and server settings
```

## 🚀 Quick Start

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone this repository:
   ```bash
   git clone <your-repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd developer-dashboard
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

## 💻 Available Commands

In the project directory, you can run:

### `npm run dev`
Starts the Vite local development server with Hot Module Replacement (HMR). Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### `npm run build`
Compiles and minifies the application outputting optimized, production-ready files directly into the `dist/` folder.

### `npm run preview`
Boots up a local server to preview the exact production build from the `dist/` folder before actual deployment.

### `npm run lint`
Runs ESLint against the `src/` directory to catch logical mistakes and unused variables.

### `npm run format`
Runs Prettier across the entire codebase to automatically format inconsistent spacing, indentations, and quotes.

---
*Built as a masterclass demonstration in Frontend Tooling & Build Systems.*
