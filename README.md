# Worcspace - Knowledge Base Dashboard UI

A responsive dashboard built with React and Tailwind CSS.

## Getting Started

```terminal
npm install
npm run dev
```

## Tech Stack

- **React 19** + **React Router v7**
- **Tailwind CSS v4** - theme tokens via `@theme` in CSS, no config file
- **Class Variance Authority** - component variants for Button and SearchBar
- **Vite** - dev server and build
- **react-icons** - icons

## Features

- Knowledge Base CRUD with a slide-in drawer
- Edit mode: pre-fills form, locks name field
- Search with 400ms debounce
- Pagination with configurable rows per page
- localStorage persistence: flicker-free via lazy `useState` initialiser
- Responsive layout: mobile sidebar overlay with hamburger menu
- Animated mobile search toggle using CSS `grid-rows` transition