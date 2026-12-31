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
    title: 'Computer Systems Engineering Student · Aspiring ML Researcher',
    location: 'Hebron, Palestine',
    tagline: 'Computer Systems Engineering student at Palestine Polytechnic University, focused on information retrieval, data systems for AI, LLM agents, and human-AI interaction in education.',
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
    intro: 'I build retrieval pipelines, LLM-agent systems, and reinforcement-learning experiments to explore how machine learning systems behave in practice.',
    primaryCta: 'View projects',
    secondaryCta: 'Get in touch',
    resumeCta: 'View resume',
  },
  about: {
    heading: 'A strong base for research.',
    body: "I'm a Computer Systems Engineering student at Palestine Polytechnic University working toward a career in machine learning research. My main interests are information retrieval, data systems for AI, LLM agents, and human-AI interaction in education. Competitive programming has given me a solid command of algorithms and data structures and the habit of reasoning carefully about correctness and efficiency. I apply that same discipline to experimental software: clear assumptions, readable code, and results that can be measured and compared.",
    addendum: "I work primarily in C# and Python, with C++ where performance matters, and I'm comfortable picking up new tools when a project calls for them. I'm currently seeking a research internship where I can help build and evaluate experimental systems while growing toward a research career.",
  },
  skills: {
    heading: 'Tools I use to explore and build.',
    intro: 'A growing toolkit shaped by coursework, competitive programming, and research-style projects.',
    groups: [
      { label: 'AI & ML', skills: ['PyTorch', 'transformer fine-tuning', 'LoRA (PEFT)', 'embeddings and retrieval (Qdrant, Ollama)', 'LLM agents', 'reinforcement learning (PPO)', 'MediaPipe', 'ONNX inference'] },
      { label: 'Languages', skills: ['Python', 'C#', 'C++', 'Kotlin', 'SQL'] },
      { label: 'Backend & Data', skills: ['ASP.NET Core Web API', 'REST API design', 'Entity Framework relationships (one-to-many, many-to-many)', 'relational schema design'] },
      { label: 'Desktop & UI', skills: ['PyQt6', 'KDE Plasma / Wayland integration', 'D-Bus', 'system tray apps'] },
      { label: 'Game Dev', skills: ['Godot Engine', 'Godot RL Agents', 'shaders (GDShader)'] },
      { label: 'Tools', skills: ['Git & GitHub', 'Linux', 'Docker', 'GitHub Actions'] },
    ],
  },
  projects: {
    heading: 'Selected work, from retrieval systems to learning agents.',
    intro: 'Projects driven by questions about how systems retrieve, learn, adapt, and behave in practice.',
    codeLabel: 'Code projects',
    gamesLabel: 'Playable games',
    items: [
      {
        title: 'RAG Service for STEM Textbooks',
        description: 'A self-hosted retrieval-augmented generation backend for STEM textbook PDFs: upload validation, OCR to Markdown with LaTeX formulas (MinerU), figure extraction, content-hash caching, semantic chunking, embeddings via Ollama, and vector indexing in Qdrant — all behind an ASP.NET Core API with background job queueing and live status. Evaluated on 60 Math StackExchange questions over a 789-page calculus textbook: the top five results contained a full answer for 63.3% of questions and at least a partial answer for 86.7%.',
        tech: ['C#', 'ASP.NET Core', 'Qdrant', 'Ollama', 'MinerU OCR'],
        repo: 'https://github.com/MohammadAlkurd/RAG',
        featured: true,
        kind: 'code',
      },
      {
        title: 'Grove',
        description: 'A model-independent AI tutoring harness: a desktop study app built around a step-by-step agent loop where the model proposes actions (open memory notes, read textbook pages, call MCP tools) and the harness enforces permissions, limits and saving. Swappable local and cloud models, a visible and editable memory graph, course-material integration, and a test and benchmark suite for comparing model behaviour.',
        tech: ['Python', 'QML', 'MCP', 'Ollama', 'LLM agents'],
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
        title: 'Prompt Injection Detector',
        description: 'Fine-tuned ModernBERT-base to classify text as clean or prompt injection across six public datasets (33,536 texts after deduplication, 15,907 held out). Compared full fine-tuning, LoRA, and classifier-only training on an 8 GB GPU: full fine-tuning reached 97.96% test accuracy, while LoRA hit 97.30% training just 0.36% of parameters with 46% less training time and 38% less peak GPU memory.',
        tech: ['Python', 'PyTorch', 'Transformers', 'PEFT', 'LoRA'],
        repo: 'https://github.com/MohammadAlkurd/Prompt-injection-detector',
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
        degree: 'B.Sc. Computer Systems Engineering',
        location: 'Hebron, Palestine',
        period: '2025 — Present',
        note: 'GPA 96.1/100, ranked first in cohort. President\'s Honour List both semesters, with a full tuition scholarship for semester averages of 95/100 or higher. 11th place at PCPC (Palestinian Collegiate Programming Contest) — the national ICPC qualifier whose top teams advance to ACPC.'
      },
    ],
  },
  contact: {
    heading: 'Let’s talk research.',
    body: 'I’m especially interested in research internships in information retrieval, data systems for AI, LLM agents, and human-AI interaction in education. I’m also open to software internships and collaboration.',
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
