/* ==================================================================
   TOUT LE CONTENU DU PORTFOLIO EST ICI.
   Remplace les valeurs marquées TODO par tes vraies infos.
   ================================================================== */

export const profile = {
  name: "Mathias Mallet",
  handle: "mathias",
  host: "aix",
  title: "Étudiant développeur",
  formation: "BUT Informatique — 2e année",
  school: "IUT d'Aix-Marseille, Aix-en-Provence",
  status: "Recherche de stage", // TODO
  wip: "En construction",
  tagline: "Étudiant en 2e année de BUT Informatique à Aix-en-Provence.",
  highlights: [
    "Fort attrait pour le DevOps, l'architecture et le déploiement (Docker, CI/CD GitHub Actions, Linux).",
    "Développement web & applicatif (C++, Python, Java, PHP) et bases de données PostgreSQL/SQL.",
    "Micro-entreprise Novium : sites modulaires Jamstack & outils CLI.",
  ],
  email: "mathias.m2502@gmail.com",
  github: "https://github.com/eabc2318",
  linkedin: "https://www.linkedin.com/in/ton-profil", // TODO
  cv: "/cv.pdf", // TODO : dépose ton CV dans public/cv.pdf
};

/* Logo ASCII du Hero — Mathias Mallet */
export const banner = String.raw`
 __  __    _  _____ _   _ ___    _    ____
|  \/  |  / \|_   _| | | |_ _|  / \  / ___|
| |\/| | / _ \ | | | |_| || |  / _ \ \___ \
| |  | |/ ___ \| | |  _  || | / ___ \___) |
|_|  |_/_/   \_\_| |_| |_|___/_/   \_\____/

 __  __    _    _     _     _____ _____
|  \/  |  / \  | |   | |   | ____|_   _|
| |\/| | / _ \ | |   | |   |  _|   | |
| |  | |/ ___ \| |___| |___| |___  | |
|_|  |_/_/   \_\_____|_____|_____| |_|
`;

export type TechItem = {
  name: string;
  category: "langage" | "web" | "outil";
  ascii: string;
};

/* Carrousel des langages et outils en vrai ASCII art (5 lignes chacun) */
export const techStack: TechItem[] = [
  {
    name: "C++",
    category: "langage",
    ascii: String.raw`
  ___
 / __|  |   |
| |    -+- -+-
| |__   |   |
 \___|
`,
  },
  {
    name: "Python",
    category: "langage",
    ascii: String.raw`
   _____
  |o    |
 _|____ |
|  ____|_
|_____o|
`,
  },
  {
    name: "Java",
    category: "langage",
    ascii: String.raw`
    ( (
     ) )
  ........
  |      |]
  \______/
`,
  },
  {
    name: "SQL",
    category: "langage",
    ascii: String.raw`
  .-----.
 (_______)
 |  SQL  |
 |_______|
 '-------'
`,
  },
  {
    name: "HTML/CSS",
    category: "web",
    ascii: String.raw`
  /     / \
 /     /   \
<     /     >
 \   /     /
  \ /     /
`,
  },
  {
    name: "Astro",
    category: "web",
    ascii: String.raw`
     /\
    /  \
   / /\ \
  /_/  \_\
    '~~'
`,
  },
  {
    name: "PHP",
    category: "web",
    ascii: String.raw`
  .--------.
 /          \
|   p  h  p  |
 \          /
  '--------'
`,
  },
  {
    name: "PostgreSQL",
    category: "outil",
    ascii: String.raw`
    .--.
   /  o \__
  (     ___)
   |   |
   |_|_|
`,
  },
  {
    name: "Git",
    category: "outil",
    ascii: String.raw`
     o
     |\
   o-o o
     |/
     o
`,
  },
  {
    name: "Linux",
    category: "outil",
    ascii: String.raw`
    .--.
   |o_o |
   |:_/ |
  //   \ \
 (|     | )
`,
  },
  {
    name: "GitHub Actions",
    category: "outil",
    ascii: String.raw`
 .---------.
 |  ( > )  |
 '----+----'
   ___|___
  [CI] [CD]
`,
  },
  {
    name: "Docker",
    category: "outil",
    ascii: String.raw`
   [][][]
 [][][][][]
 \________/~~
  \______/
  ~~~~~~~~
`,
  },
  {
    name: "Maven",
    category: "outil",
    ascii: String.raw`
 +--------+
 |  mvn   |
 | <pom/> |
 | [✓] ok |
 +--------+
`,
  },
  {
    name: "UML",
    category: "outil",
    ascii: String.raw`
 +--------+
 | Class  |
 +--------+
 | +id    |
 +--------+
`,
  },
];

export type Project = {
  name: string;
  context: string;
  year: string;
  desc: string;
  stack: string[];
  badge?: string;
  accent?: "yellow" | "green" | "pink";
  repo?: string;
  demo?: string;
};

/* Projets scolaires (BUT Informatique) */
export const schoolProjects: Project[] = [
  {
    name: "Concours SEO — Flexarion",
    context: "Concours SEO · BUT2",
    year: "2026",
    badge: "★ 1er place",
    accent: "yellow",
    desc: "1er du concours SEO sur le mot-clé cible « Flexarion » : architecture sémantique, maillage interne, optimisation des performances et indexation.",
    stack: ["HTML/CSS", "SEO", "Performance"],
    repo: "https://github.com/eabc2318/flexarion-seo",
  },
  {
    name: "Qui est-ce ? (MVC)",
    context: "SAÉ R3.01 · BUT2",
    year: "2026",
    badge: "CI/CD · Docker",
    accent: "green",
    desc: "Application web en équipe (architecture MVC). En charge de la conception de la base de données PostgreSQL, de la couche Modèle et de l'architecture de déploiement (Docker + CI/CD GitHub Actions).",
    stack: ["PHP", "PostgreSQL", "MVC", "Docker", "GitHub Actions"],
    repo: "https://github.com/QuiEstCe-IUT/BUT-R3.01-SAE",
  },
  {
    name: "Simulation Village de Noël",
    context: "BUT2",
    year: "2025",
    badge: "CI/CD",
    accent: "green",
    desc: "Simulation d'un village de Noël développée en Java avec mise en œuvre de patrons de conception (Design Patterns) et intégration/déploiement continu (CI/CD).",
    stack: ["Java", "Maven", "Patrons de conception", "CI/CD"],
    repo: "https://github.com/eabc2318/santa-village-simulation",
  },
  {
    name: "Système de vote",
    context: "BUT1",
    year: "2025",
    accent: "green",
    desc: "Simulateur de scrutins et d'algorithmes de vote développé en C++ (calcul des résultats selon plusieurs modes de scrutin).",
    stack: ["C++", "Algorithmique"],
    repo: "https://github.com/eabc2318/Simulateur-de-scrutins-et-algorithmes-de-vote-en-C-",
  },
  {
    name: "PageRank",
    context: "BUT1",
    year: "2025",
    accent: "green",
    desc: "Implémentation de l'algorithme PageRank en Python sur des graphes orientés : modélisation, calcul itératif et classement de nœuds.",
    stack: ["Python", "Graphes", "Algorithmique"],
  },
];

/* Projets personnels & micro-entreprise */
export const personalProjects: Project[] = [
  {
    name: "Novium",
    context: "Micro-entreprise",
    year: "2026",
    badge: "Fondateur",
    accent: "pink",
    desc: "Conception de sites web via un moteur de création modulaire Jamstack développé avec Astro.",
    stack: ["Astro", "Jamstack", "Modulaire"],
    repo: "https://github.com/Novium-web/novium-astro-engine",
  },
  {
    name: "Vinyfire",
    context: "Projet perso",
    year: "2026",
    accent: "pink",
    desc: "Interface en ligne de commande (CLI) en Python dédiée au téléchargement de musique directement depuis le terminal.",
    stack: ["Python", "CLI", "Terminal"],
    repo: "https://github.com/eabc2318/Vinyfire",
  },
];
