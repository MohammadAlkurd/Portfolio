export interface SocialLink {
  label: string
  href: string
  icon: 'github' | 'linkedin' | 'itch'
}

export interface SkillGroup {
  label: string
  skills: string[]
}

export interface Project {
  title: string
  description: string
  tech: string[]
  repo?: string
  demo?: string
  demoLabel?: string
  demoIsHttp?: boolean
  featured?: boolean
  kind: 'code' | 'game'
  genre?: string
}

export interface EducationEntry {
  institution: string
  degree: string
  location: string
  period: string
  note?: string
}

export interface PortfolioContent {
  identity: {
    name: string
    title: string
    location: string
    tagline: string
    email: string
    resume: string
  }
  navigation: { label: string; href: string }[]
  hero: { eyebrow: string; intro: string; primaryCta: string; secondaryCta: string; resumeCta: string }
  about: { heading: string; body: string; addendum: string }
  skills: { heading: string; intro: string; groups: SkillGroup[] }
  projects: { heading: string; intro: string; codeLabel: string; gamesLabel: string; items: Project[] }
  education: { heading: string; intro: string; entries: EducationEntry[] }
  contact: { heading: string; body: string; emailLabel: string; githubLabel: string; linkedinLabel: string; itchLabel: string }
  socials: SocialLink[]
  footer: string
}

export const PLACEHOLDER_RESUME_URL = 'PLACEHOLDER_RESUME_URL'
export const content: PortfolioContent = {
  identity: {
    name: 'Mohammed Kord',
    title: 'Computer Engineering Student',
    location: 'Hebron, Palestine',
    tagline: 'Computer Engineering student at Palestine Polytechnic University, focused on artificial intelligence, competitive programming, and software engineering.',
    email: 'alkurd.2000.md@gmail.com',
    resume: 'https://mohammadalkurd.github.io/Portfolio/mohammed-kord-cv.pdf',
  },
  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'Hello, I’m Mohammed',
    intro: 'I build well-engineered software, from machine learning models to backend services and desktop applications.',
    primaryCta: 'View projects',
    secondaryCta: 'Get in touch',
    resumeCta: 'View resume',
  },
  about: {
    heading: 'Strong fundamentals, applied to real software.',
    body: "I'm a Computer Engineering student at Palestine Polytechnic University with a strong interest in artificial intelligence, competitive programming, and software engineering. Competitive programming has given me a solid command of algorithms and data structures and the habit of reasoning carefully about correctness and efficiency. I apply that same discipline to building software: clean architecture, readable code, and solutions that hold up in real use, whether the problem calls for a machine learning model, a backend service, or a desktop application.",
    addendum: "I work primarily in C# and Python, with C++ where performance matters, and I'm comfortable picking up new tools when a project calls for them. I'm currently seeking a part-time software engineering role where I can contribute to a team and keep growing as an engineer.",
  },
  skills: {
    heading: 'Tools I use to make ideas real.',
    intro: 'A growing toolkit shaped by coursework, experiments, and projects that needed to ship.',
    groups: [
      { label: 'Languages', skills: ['C#', 'Python', 'C++', 'SQL'] },
      { label: 'Backend & Data', skills: ['ASP.NET Core Web API', 'REST API design', 'Entity Framework relationships (one-to-many, many-to-many)', 'relational schema design'] },
      { label: 'Desktop & UI', skills: ['PyQt6', 'KDE Plasma / Wayland integration', 'D-Bus', 'system tray apps'] },
      { label: 'AI & ML', skills: ['PyTorch (MLP classifiers)', 'hand-landmark detection', 'reinforcement learning', 'ONNX inference', 'AI-assisted development and research'] },
      { label: 'Game Dev', skills: ['Godot Engine', 'Godot RL Agents', 'shaders (GDShader)'] },
      { label: 'Tools', skills: ['Git & GitHub', 'Linux', 'GitHub Actions'] },
    ],
  },
  projects: {
    heading: 'Selected work, from systems to play.',
    intro: 'A mix of useful desktop software, backend foundations, and small games built to learn by doing.',
    codeLabel: 'Code projects',
    gamesLabel: 'Playable games',
    items: [
      {
        title: 'RAG Service for STEM Textbooks',
        description: 'A self-hosted retrieval-augmented generation backend for STEM textbook PDFs: upload validation, OCR to Markdown with LaTeX formulas (MinerU), figure extraction, content-hash caching, semantic chunking, embeddings via Ollama, and vector indexing in Qdrant — all behind an ASP.NET Core API with background job queueing and live status.',
        tech: ['C#', 'ASP.NET Core', 'Qdrant', 'Ollama', 'MinerU OCR'],
        repo: 'https://github.com/MohammadAlkurd/RAG',
        featured: true,
        kind: 'code',
      },
      {
        title: 'Grove',
        description: 'A model-independent AI tutoring harness: a desktop study app built around a step-by-step agent loop where the model proposes actions (open memory notes, read textbook pages, call MCP tools) and the harness enforces permissions, limits and saving. Swappable local and cloud models, a visible and editable memory graph, course-material integration, and a test and benchmark suite for comparing model behaviour.',
        tech: ['Python', 'Rust', 'QML', 'MCP', 'LLM agents'],
        repo: 'https://github.com/MohammadAlkurd/grove',
        featured: true,
        kind: 'code',
      },
      {
        title: 'Hand Gestures To Action',
        description: 'A PyQt6 desktop app for KDE Linux that turns custom webcam hand gestures into real actions. Record a gesture, it extracts hand landmarks and trains a small MLP classifier, then bind the gesture to a keypress or script and the inference loop fires it live. Includes a test mode that shows predictions without triggering actions.',
        tech: ['Python', 'PyQt6', 'PyTorch', 'MediaPipe hand landmarks', 'pynput'],
        repo: 'https://github.com/MohammadAlkurd/Hand-Gestures-To-Action',
        featured: true,
        kind: 'code',
      },
      {
        title: 'RL Godot',
        description: 'A reinforcement-learning experiment in the Godot engine: a ragdoll agent trained with Godot RL Agents and run back in-engine through an exported ONNX policy, with custom shaders for the scene.',
        tech: ['Godot', 'C#', 'Godot RL Agents', 'ONNX'],
        repo: 'https://github.com/MohammadAlkurd/RL_godot',
        featured: true,
        kind: 'code',
      },
      {
        title: 'Cambridge Battlecode 2026',
        description: 'Took part in Cambridge Battlecode 2026, an international programming competition, by writing a bot in C++ that plays against other teams’ bots. I made international friends and gained valuable knowledge along the way.',
        tech: ['C++'],
        kind: 'code',
      },
      {
        title: 'Employment API',
        description: 'A RESTful API over Employees and Departments with a one-to-many relationship, deployed with a live Swagger UI to try the endpoints.',
        tech: ['C#', 'ASP.NET Core', 'Entity Framework', 'SQL', 'Swagger'],
        repo: 'https://github.com/MohammadAlkurd/Employment',
        demo: 'http://employment.runasp.net/swagger/index.html',
        demoLabel: 'Open HTTP demo',
        demoIsHttp: true,
        kind: 'code',
      },
      {
        title: 'Gemini Popup for KDE',
        description: 'An always-resident Gemini popup for KDE Plasma. A daemon keeps the web view warm in the system tray and a D-Bus toggle call pops it open at the mouse cursor, so it works identically on X11 and Wayland.',
        tech: ['Python', 'PyQt6 WebEngine', 'D-Bus', 'KDE Plasma'],
        repo: 'https://github.com/MohammadAlkurd/gemini_popup_kde_wayland',
        kind: 'code',
      },
      {
        title: 'Quoridor',
        description: 'A digital implementation of the Quoridor board game in Godot 4, written in C# with local two-player play.',
        tech: ['Godot', 'C#'],
        repo: 'https://github.com/MohammadAlkurd/Quoridor',
        demo: 'https://mohammadalkurddev.itch.io/quoridor-demo',
        demoLabel: 'Play demo',
        kind: 'game',
        genre: 'Strategy',
      },
      {
        title: 'Student–Course Relations',
        description: 'A worked implementation of a many-to-many relationship between students and courses using a join table — schema design and data access fundamentals.',
        tech: ['C#', 'SQL', 'Entity Framework'],
        repo: 'https://github.com/MohammadAlkurd/Student-Course',
        kind: 'code',
      },
      {
        title: 'A Pentagon Game',
        description: 'A small Unity game published on itch.io.',
        tech: ['Unity', 'C#'],
        demo: 'https://mohammadalkurddev.itch.io/a-pentagon-game',
        demoLabel: 'Play on itch.io',
        kind: 'game',
      },
      {
        title: 'Cookie Eater',
        description: 'A small Unity game published on itch.io.',
        tech: ['Unity', 'C#'],
        demo: 'https://mohammadalkurddev.itch.io/cookie-eater',
        demoLabel: 'Play on itch.io',
        kind: 'game',
      },
    ],
  },
  education: {
    heading: 'Learning by building.',
    intro: 'The foundations behind the work — with plenty more still ahead.',
    entries: [
      {
        institution: 'Palestine Polytechnic University',
        degree: 'B.Sc. Computer Engineering',
        location: 'Hebron, Palestine',
        period: '2025 — Present',
        note: '11th place at PCPC (Palestinian Collegiate Programming Contest) — the national ICPC qualifier whose top teams advance to ACPC.',
      },
    ],
  },
  contact: {
    heading: 'Let’s build something useful.',
    body: 'Open to part-time roles, internships, freelance work, and collaboration. Reach me by email or on GitHub.',
    emailLabel: 'Send an email',
    githubLabel: 'GitHub profile',
    linkedinLabel: 'LinkedIn profile',
    itchLabel: 'itch.io profile',
  },
  socials: [
    { label: 'GitHub', href: 'https://github.com/MohammadAlkurd', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mohammed-kord-7a027738a/', icon: 'linkedin' },
    { label: 'itch.io', href: 'https://mohammadalkurddev.itch.io/', icon: 'itch' },
  ],
  footer: 'Designed and built by Mohammed Kord.',
}
