import Portrait from "@/components/portrait";
import Reveal from "@/components/beautiful/reveal";
import ScrollHint from "@/components/beautiful/scroll-hint";

const EMAIL = "michele.colombino.1996@gmail.com";
const GITHUB = "https://github.com/aamshaegar";

const SITES = [
  { name: "REAL-EI", url: "https://www.real-ei.it/welcome", color: "#2563eb", text: "Real Estate Intelligence: platform and AI analysis of technical documents." },
  { name: "IMP-ACTIVE", url: "https://imp-active.it/", color: "#047857", text: "Web app with AI for producing social-impact evaluation questionnaires." },
  { name: "Cata-LOH", url: "https://www.cataloh.it/", color: "#9f1239", text: "Search and visualisation of historical school catalogues." },
  { name: "Materialità Scolastica", url: "https://www.materialitascolastica.it/", color: "#b45309", text: "Research centre on school materiality and cultural heritage." },
  { name: "Beautiful Suite", url: "https://aamshaegar.github.io/nextjs-beautiful-suite", color: "#0891b2", text: "The React components I reuse across these websites, collected, generic and ready to download." },
  { name: "My Music Space", url: "https://mymusicspace.altervista.org/", color: "#7c3aed", text: "A personal music website." },
];

const EXPERIENCE = [
  { when: "Jul 2026 – present", role: "Co-founder · Technical lead & designer", where: "REAL-EI, startup incubated at 2i3T (University of Turin)",
    text: "Software architecture and full-stack development of the web platform; AI solutions for the automatic analysis of technical documentation, experimenting with generative models in proptech." },
  { when: "Aug – Oct 2026", role: "Research fellow", where: "University of Turin",
    text: "“Information extraction and integration from historical texts using GenAI and large-scale data analytics” (Horizon ICOS). Front-end of a web app to search and visualise historical catalogues; automatic data extraction from historical records." },
  { when: "Nov 2025 – Mar 2026", role: "Research fellow", where: "University of Turin",
    text: "“From historical source to source of innovation”: school archives and AI for a generative use of cultural heritage. Front-end of the historical catalogues web app; automatic data extraction from school records." },
  { when: "Oct 2025 – Feb 2026", role: "Research assistant", where: "Fondazione Collegio Carlo Alberto",
    text: "Full-stack web app with integrated AI for the automatic production of evaluation questionnaires (social impact measurement project)." },
  { when: "Sep – Dec 2025", role: "Teaching support", where: "University of Turin, Department of Earth Sciences",
    text: "Full-stack web app for managing the “Collezioni Geologiche in Rete” geological collections." },
  { when: "Jun – Sep 2025", role: "Research fellow", where: "University of Turin, Department of Economics and Statistics",
    text: "Full-stack web app for the automatic production of evaluation questionnaires for the third sector." },
  { when: "2023 – 2024", role: "Research fellow", where: "University of Turin · funded by Intesa Sanpaolo",
    text: "Federated Learning Named Entity Recognition for anti-money-laundering: synthetic datasets and entity resolution of joint account holders." },
  { when: "2022 – 2023", role: "Research fellow", where: "University of Turin · funded by the Ministry of Justice",
    text: "NEXT-GENERATION UPP, legal informatics: scraping of legal texts, automatic classification of judgments, alignment of case-law taxonomies." },
];

const EDUCATION = [
  { degree: "MSc in Artificial Intelligence", where: "University of Turin", year: "2025", grade: "109/110" },
  { degree: "BSc in Computer Science", where: "University of Turin", year: "2021", grade: "97/110" },
];

const SKILLS = {
  Languages: ["Java", "Python", "JavaScript", "C", "PHP", "SQL"],
  "Web & backend": ["React", "Next.js", "Vue.js", "Node.js", "Java Spring", "Microservices"],
  "AI & research": ["Agentic AI", "Knowledge Management", "Generative AI / LLMs", "NLP", "Machine & Deep Learning", "Seq2Seq fine-tuning", "Prompt engineering"],
  Spoken: ["Italian (native)", "English (C1)"],
};

const PUBLICATIONS = [
  { year: "2026", title: "Enriching Cultural Heritage Knowledge Graphs from Historical Travel Narratives", venue: "EKAW-26, Springer LNAI", url: "https://link.springer.com/chapter/10.1007/978-3-032-41614-8_18" },
  { year: "2026", title: "A Multi-Agent Methodological Framework Enabling Knowledge-Based Digital Research Platforms for Cultural Heritage", venue: "IAI4CH 2026 @ AIxIA (accepted)" },
  { year: "2023", title: "A practical application of Artificial Intelligence techniques for legal context analysis", venue: "KDPM4LAW @ ECML PKDD 2023", url: "https://sites.google.com/view/ws-ethics-ecml23/workshop-schedule" },
  { year: "2023", title: "Augmented Reading and Similar Case Matching: from Legal Domain Experts’ Modus Operandi to a Computational Pipeline", venue: "KM4LAW @ FOIS 2023", url: "http://km4law.di.unito.it/wp-content/uploads/2023/07/FOIS_2023_paper_4674_Mignone.pdf" },
  { year: "2023", title: "Organizing the Unorganized: A Novel Approach for Transferring a Taxonomy of Labels into Flat-Labeled Document Collections", venue: "ASAIL 2023 @ ICAIL", url: "https://ceur-ws.org/Vol-3441/paper9.pdf" },
  { year: "2023", title: "A pipeline for data management, knowledge extraction and semantic analysis of unstructured legal judgments", venue: "Ital-IA 2023", url: "https://www.ital-ia2023.it/submission/41/paper" },
];

const STATS = [
  ["8+", "research & dev roles"],
  ["6", "publications"],
  ["MSc AI", "University of Turin"],
];

const h2 = "text-2xl font-semibold tracking-tight";

export default function Home() {
  return (
    <div className="space-y-20">
      {/* hero */}
      <header className="flex flex-col-reverse items-center gap-10 pt-4 md:flex-row md:items-center md:gap-14">
        <div className="flex-1 space-y-5 text-center md:text-left">
          <p className="text-sm font-semibold tracking-[0.25em] text-primary uppercase">Full Stack AI Developer</p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Michele Colombino</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Researcher, AI engineer and full-stack developer in Turin. I design and build web applications and AI-based
            solutions — Java, Python and Spring microservices on the back end, React, Vue and Next.js on the front end. My
            research focuses on <strong className="text-foreground">Knowledge Management and Agentic AI</strong>: intelligent
            systems and autonomous agents that organise, search and give value to knowledge.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <a href={GITHUB} target="_blank" rel="noreferrer"
              className="rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition hover:brightness-110">GitHub ↗</a>
            <a href={`mailto:${EMAIL}`} className="rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-muted">Email me</a>
            <a href="#websites" className="rounded-xl border px-4 py-2.5 text-sm font-medium transition hover:bg-muted">Websites I built</a>
          </div>
        </div>
        <Portrait src="/michele.jpg" alt="Michele Colombino" />
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {STATS.map(([value, label], i) => (
          <Reveal key={label} delay={i * 100}>
            <div className="rounded-2xl border bg-card/60 p-5">
              <p className="text-3xl font-semibold text-primary">{value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{label}</p>
            </div>
          </Reveal>
        ))}
      </section>

      {/* websites */}
      <section id="websites" className="scroll-mt-20 space-y-5">
        <Reveal>
          <h2 className={h2}>Websites I built</h2>
          <p className="mt-1 text-muted-foreground">Platforms for research, startups and cultural heritage.</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {SITES.map((site, i) => (
            <Reveal key={site.name} delay={(i % 2) * 120}>
              <a href={site.url} target="_blank" rel="noopener noreferrer"
                className="group relative block h-full overflow-hidden rounded-2xl border bg-card/60 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: site.color }} />
                <span aria-hidden className="absolute -top-10 -right-10 h-32 w-32 rounded-full opacity-15 blur-2xl transition-opacity group-hover:opacity-30" style={{ background: site.color }} />
                <p className="text-xl font-semibold">{site.name}</p>
                <p className="mt-2 text-sm text-muted-foreground">{site.text}</p>
                <p className="mt-5 text-sm font-medium" style={{ color: site.color }}>
                  {site.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")} <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                </p>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* experience */}
      <section id="experience" className="scroll-mt-20 space-y-6">
        <Reveal><h2 className={h2}>Experience</h2></Reveal>
        <ol className="relative space-y-8 border-l-2 border-primary/30 pl-6">
          {EXPERIENCE.map((job) => (
            <li key={`${job.when}${job.role}`} className="relative">
              <span aria-hidden className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-background bg-primary" />
              <Reveal direction="left">
                <p className="text-xs font-semibold tracking-wider text-primary uppercase">{job.when}</p>
                <h3 className="mt-1 font-semibold">{job.role}</h3>
                <p className="text-sm text-muted-foreground">{job.where}</p>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{job.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* education + skills */}
      <section id="skills" className="grid scroll-mt-20 gap-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="space-y-4">
          <h2 className={h2}>Education</h2>
          {EDUCATION.map((e) => (
            <div key={e.degree} className="rounded-xl border bg-card/60 p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold">{e.degree}</h3>
                <span className="text-sm text-muted-foreground">{e.year}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{e.where} · <strong className="text-foreground">{e.grade}</strong></p>
            </div>
          ))}
        </Reveal>
        <Reveal delay={150} className="space-y-4">
          <h2 className={h2}>Skills</h2>
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group}>
              <p className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{group}</p>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => <span key={s} className="rounded-lg border bg-card/60 px-3 py-1 text-sm">{s}</span>)}
              </div>
            </div>
          ))}
        </Reveal>
      </section>

      {/* publications */}
      <section id="publications" className="scroll-mt-20 space-y-5">
        <Reveal><h2 className={h2}>Publications</h2></Reveal>
        <Reveal>
          <ul className="divide-y rounded-2xl border bg-card/40">
            {PUBLICATIONS.map((p) => (
              <li key={p.title} className="flex gap-4 p-5">
                <span className="shrink-0 font-mono text-sm text-primary">{p.year}</span>
                <div className="min-w-0">
                  {p.url
                    ? <a href={p.url} target="_blank" rel="noreferrer" className="font-medium hover:text-primary hover:underline">{p.title}</a>
                    : <p className="font-medium">{p.title}</p>}
                  <p className="mt-1 text-sm text-muted-foreground">{p.venue}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* contact */}
      <Reveal direction="zoom">
        <section id="contact" className="relative scroll-mt-20 overflow-hidden rounded-3xl border bg-card/60 p-8 text-center sm:p-12">
          <span aria-hidden className="absolute -top-20 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl" />
          <h2 className="relative text-3xl font-semibold tracking-tight">Let’s work together</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-muted-foreground">
            Web platforms, AI for documents and knowledge, research collaborations: write me an email.
          </p>
          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110">{EMAIL}</a>
            <a href={GITHUB} target="_blank" rel="noreferrer" className="rounded-xl border px-5 py-3 text-sm font-medium transition hover:bg-muted">github.com/aamshaegar ↗</a>
          </div>
        </section>
      </Reveal>

      <ScrollHint color="var(--color-primary)" />
    </div>
  );
}
