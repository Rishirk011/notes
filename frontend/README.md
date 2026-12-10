# Notes

A lightweight notes app built with React and Vite. Create, edit, and delete notes; your notes are saved in your browser's `localStorage` and persist across page refreshes on that browser.

## Features

- Create notes with a title, description, and body
- Edit and delete notes
- Save notes locally in the browser
- Responsive interface styled with Tailwind CSS

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- JavaScript

## Getting Started

### Prerequisites

Install [Node.js](https://nodejs.org/) and npm.

### Install dependencies

Run these commands from the `frontend` directory:

```bash
cd frontend
npm install
```

### Start the development server

```bash
npm run dev
```

Vite prints the local URL in the terminal.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Data Storage

The app stores notes in the browser's `localStorage` under the `notes` key. There is no backend or external database, so notes are specific to the browser and device where they were created.

## Live Demo

[Open Notes](https://frontend-sigma-six-2qtlnzlevn.vercel.app)
