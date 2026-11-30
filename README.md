# Personal Website

A modern, responsive personal portfolio website built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS** to showcase personal information, technical skills, and GitHub projects.

## Features

- **Hero / About Section**: Displays your profile avatar, role, name, tagline, bio, and quick links.
- **Skills Showcase**: Clean, uncategorized list of individual skill badges.
- **Minimalist Project Cards**: Each card displays a single preview image, project title, short description, and a direct link to the project's GitHub repository.
- **Dark & Light Theme Toggle**: Warm Amber / Golden Honey palette paired with deep espresso dark mode (default) and warm parchment light mode, persisted in `localStorage`.
- **Contact Footer**: Interactive Copy Email button with visual feedback, plus GitHub and LinkedIn links.
- **Single-File Content Management**: All bio details, skills, and project entries live in [`src/data/portfolio.ts`](src/data/portfolio.ts).

## Tech Stack

- [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)

## Project Structure

```text
├── public/
│   └── images/          # Avatar, project thumbnails, and app icons
├── src/
│   ├── components/      # Navbar, Hero, Skills, Projects, ProjectCard, Footer
│   ├── data/
│   │   └── portfolio.ts # Centralized personal info, skills, and projects data
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update:
- `personalInfo` (name, role, tagline, about text, avatar path, email, social links)
- `skills` (array of skill names)
- `projects` (array of `{ id, title, description, image, githubUrl }`)
