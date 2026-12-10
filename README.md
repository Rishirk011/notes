# Notes App

A simple notes app built with React and Tailwind CSS. Create, view, edit and delete notes, with data saved in the browser using localStorage.

**Live demo:** https://frontend-sigma-six-2qtlnzlevn.vercel.app/

## Features

- Create, read, edit and delete notes (full CRUD)
- Notes persist after refresh using localStorage
- Responsive grid layout for mobile, tablet and desktop
- Click a field to edit it, with change and cancel options
- Title length limit

## Tech Stack

- React (hooks: useState, useEffect)
- Tailwind CSS
- localStorage
- Deployed on Vercel

## Run Locally

```bash
git clone https://github.com/Rishirk011/notes
cd your-repo
npm install
npm run dev
```

## Project Structure

```
src/
  App.jsx
  component/
    Button.jsx
    Card.jsx
    DisplayNote.jsx
    Loading.jsx
    Tab.jsx
```

## What I Learned

- Component-based structure and passing props
- Lifting state up and updating arrays immutably with map and filter
- Persisting state with localStorage
