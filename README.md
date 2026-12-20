# Portfolio

[![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)](https://astro.build)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?logo=githubpages&logoColor=white)](https://eabc2318.github.io)
[![Deploy](https://github.com/eabc2318/eabc2318.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/eabc2318/eabc2318.github.io/actions/workflows/deploy.yml)

En ligne : **https://eabc2318.github.io**

## Lancer

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # génère dist/
npm run preview
```

## Personnaliser

Tout le contenu est dans **`src/data/profile.ts`** :
- `profile` : infos, bio, points clés, email, GitHub, LinkedIn, CV (`public/cv.pdf`)
- `banner` : logo ASCII du Hero
- `techStack` : langages & outils du carrousel ASCII
- `schoolProjects` / `personalProjects` : boîtes de projets affichées en bas de page

## Structure

```
src/
├── components/
│   ├── HeroPrompt.astro    invite de commande interactive du Hero
│   ├── TechCarousel.astro  carrousel infini ASCII des langages & outils
│   └── ProjectCard.astro   boîtes projets
├── data/profile.ts         ← contenu
├── layouts/Layout.astro
├── pages/index.astro
└── styles/global.css       palette sombre + JetBrains Mono + animations
```
