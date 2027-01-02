import { Github, Linkedin, Mail, FileText, ExternalLink } from 'lucide-react'

const LINKEDIN = 'https://www.linkedin.com/in/mohammed-kord-7a027738a/'
const GITHUB = 'https://github.com/MohammadAlkurd'
const EMAIL = 'alkurd.2000.md@gmail.com'

const featured = [
  {
    theme: 't-coral',
    tag: 'Featured',
    title: 'Grove',
    url: 'https://github.com/MohammadAlkurd/grove',
    stack: 'Python · QML · MCP · Ollama',
    bullets: [
      'A model-independent desktop tutoring harness — local and cloud LLMs share persistent course memory, tools and chat history across interchangeable providers.',
      'Two-stage agent loop: a planner writes a short guide, then an agent calls tools one at a time, with step limits and user approval for memory changes.',
      'Qt/QML desktop app with an editable memory graph, MCP permission system and encrypted credential storage.',
    ],
  },
  {
    theme: 't-sky',
    tag: 'Featured',
    title: 'RAG service for STEM textbooks',
    url: 'https://github.com/MohammadAlkurd/RAG',
    stack: 'C# · ASP.NET Core · MinerU · Ollama · Qdrant',
    bullets: [
      'Local textbook retrieval service: MinerU extracts text and LaTeX, Ollama embeds sections into Qdrant, and a local model answers with section citations.',
      'Upload validation, deduplication and a bounded job queue with progress tracking — orchestrated to run the whole pipeline on a single 8 GB GPU.',
    ],
    stat: '📐 789-page calculus textbook → 1,322 chunks · full answer in top-5 for 63.3% of 60 Math SE questions, partial for 86.7%',
  },
  {
    theme: 't-mint',
    tag: 'Featured',
    title: 'Prompt injection detector',
    url: 'https://github.com/MohammadAlkurd/Prompt-injection-detector',
    stack: 'Python · PyTorch · Transformers · PEFT',
    bullets: [
      'Fine-tuned ModernBERT to classify text as clean or prompt injection — 33,536 training texts, 15,907 held-out.',
      'Compared full fine-tuning, LoRA and classifier-only training on an 8 GB GPU.',
    ],
    stat: '🛡️ 97.96% test accuracy (full FT) · LoRA hits 97.30% training just 0.36% of parameters',
  },
]

const minis = [
  {
    emoji: '🧪',
    title: 'Teaching an LLM invented slang',
    url: 'https://github.com/MohammadAlkurd/slang-acquisition-dynamics',
    body: 'LoRA-tuned Qwen3.5-2B on 70 conversations that give three made-up words new meanings, then tracked epoch by epoch what it learned and what it cost, over 3 seeds with blind double grading.',
  },
  {
    emoji: '✋',
    title: 'Hand Gestures to Action',
    url: 'https://github.com/MohammadAlkurd/Hand-Gestures-To-Action',
    body: 'PyQt6 desktop app that recognizes custom hand gestures from a webcam (MediaPipe) and binds them to keypresses and actions.',
  },
  {
    emoji: '🚶',
    title: 'Ragdoll reinforcement learning',
    url: 'https://github.com/MohammadAlkurd/RL_godot',
    body: 'Trained a ragdoll to walk with PPO in Godot — too little reward for staying upright and it learned to crawl instead. Policy exported to ONNX, running with no Python runtime.',
  },
  {
    emoji: '🎮',
    title: 'Game jams & toys',
    url: 'https://mohammadalkurddev.itch.io',
    body: 'Small Unity experiments and jam games on itch.io — where I go to remember that building things is supposed to be fun.',
  },
]

const honors = [
  '🏅 President\u2019s Honour List — both semesters',
  '🎓 Full tuition scholarship (95+ average)',
  '💻 11th place, Palestinian Collegiate Programming Contest',
  '👨‍🏫 Volunteer C++ instructor, 10–20 high-school students',
]

const skillGroups = [
  {
    name: 'Machine learning',
    skills: ['PyTorch', 'transformer fine-tuning', 'LoRA / PEFT', 'PPO', 'embeddings & vector retrieval', 'Qdrant', 'MediaPipe'],
  },
  {
    name: 'Languages',
    skills: ['Python', 'C#', 'C++', 'SQL'],
  },
  {
    name: 'Backend & tools',
    skills: ['ASP.NET Core', 'REST APIs', 'job queues', 'Git', 'Linux', 'Docker', 'GitHub Actions'],
  },
]

function App() {
  return (
    <>
      <header className="hero">
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
        <div className="wrap">
          <span className="hey">👋 hey, I'm Mohammed</span>
          <h1>
            Mohammed <span className="hl2">Kord</span>
          </h1>
          <p className="lede">
            I'm a second-year Computer Systems Engineering student at Palestine Polytechnic University, ranked 1st in
            my cohort, working toward research in <strong>LLM agents</strong>, <strong>machine learning systems</strong>
            , and <strong>AI alignment and safety</strong>. The projects below are how I train for it: each one built
            end-to-end, measured honestly, failures included.
          </p>
          <div className="quicklinks">
            <a className="btn primary" href={GITHUB} target="_blank" rel="noreferrer">
              <Github size={17} /> GitHub
            </a>
            <a className="btn ghost" href={LINKEDIN} target="_blank" rel="noreferrer">
              <Linkedin size={17} /> LinkedIn
            </a>
            <a className="btn ghost" href="/Portfolio/mohammed-kord-cv.pdf" target="_blank" rel="noreferrer">
              <FileText size={17} /> CV
            </a>
            <a className="btn ghost" href={`mailto:${EMAIL}`}>
              <Mail size={17} /> Say hi
            </a>
          </div>
        </div>
      </header>

      <div className="strip" aria-hidden="true">
        <span>
          LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦ LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦ LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦ LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦ LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦ LLM agents ✦ machine learning ✦ alignment & AI safety ✦ human-AI learning ✦
        </span>
      </div>

      <main className="wrap">
        <section id="projects">
          <div className="kicker">
            <span className="dot" style={{ background: 'var(--coral)' }} />
            <h2>Things I've built</h2>
            <span className="line" />
          </div>

          <div className="featured">
            {featured.map((p) => (
              <article className={`proj ${p.theme}`} key={p.title}>
                <span className="tag">{p.tag}</span>
                <h3>
                  <a href={p.url} target="_blank" rel="noreferrer">
                    {p.title}
                  </a>
                </h3>
                <div className="stack">{p.stack}</div>
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {p.stat && <span className="stat">{p.stat}</span>}
              </article>
            ))}
          </div>

          <div className="minis">
            {minis.map((m) => (
              <div className="mini" key={m.title}>
                <h4>
                  <a href={m.url} target="_blank" rel="noreferrer">
                    {m.emoji} {m.title} <ExternalLink size={13} style={{ verticalAlign: '-1px' }} />
                  </a>
                </h4>
                <p>{m.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="education">
          <div className="kicker">
            <span className="dot" style={{ background: 'var(--sun)' }} />
            <h2>First in cohort.</h2>
            <span className="line" />
          </div>
          <div className="edu">
            <div className="badge">96.1</div>
            <div>
              <h3>Palestine Polytechnic University — B.Sc. Computer Systems Engineering</h3>
              <p>Second year, expected after Spring 2029 · GPA 96.1/100 · Tawjihi scientific stream: 99.4/100</p>
              <span className="rank">★ ranked 1st in cohort</span>
            </div>
          </div>
          <div className="honors">
            {honors.map((h) => (
              <span className="honor" key={h}>
                {h}
              </span>
            ))}
          </div>
        </section>

        <section id="skills">
          <div className="kicker">
            <span className="dot" style={{ background: 'var(--mint)' }} />
            <h2>The toolbox</h2>
            <span className="line" />
          </div>
          <div className="skillgroups">
            {skillGroups.map((g) => (
              <div className="skillgroup" key={g.name}>
                <h4>{g.name}</h4>
                <div className="skills">
                  {g.skills.map((s) => (
                    <span className="sk" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <h2>
            Let's build something <em>bright</em>.
          </h2>
          <p>
            I'm looking for research internships and fellowships in LLM agents, ML systems, alignment & AI safety, and
            AI-for-education. If you're working on any of those, I'd love to hear from you.
          </p>
          <div className="quicklinks">
            <a className="btn primary" href={`mailto:${EMAIL}`}>
              {EMAIL}
            </a>
            <a className="btn ghost footer-ghost" href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="btn ghost footer-ghost" href={LINKEDIN} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
          <p className="fine">© 2027 Mohammed Kord · Hebron, Palestine · built with too much coffee ☕</p>
        </div>
      </footer>
    </>
  )
}

export default App
