import Image from "next/image";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.75h18v10.5H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ScholarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4 3.5 8.8 12 13.5l8.5-4.7L12 4Z" fill="currentColor" />
      <path d="M7 12.5V16c0 1.9 2.4 3.5 5 3.5s5-1.6 5-3.5v-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.2 8.3A1.55 1.55 0 1 0 6.2 5.2a1.55 1.55 0 0 0 0 3.1ZM4.9 9.9h2.6v8.2H4.9zM11.1 9.9h2.5V11h.04c.35-.66 1.2-1.36 2.47-1.36 2.64 0 3.13 1.74 3.13 4v4.46h-2.62v-3.95c0-.94-.02-2.15-1.31-2.15s-1.5 1.02-1.5 2.08v4.02h-2.7z" fill="currentColor" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.8a8.7 8.7 0 0 0-2.75 16.96c.43.08.59-.18.59-.41v-1.44c-2.41.53-2.92-1.02-2.92-1.02-.4-1-.96-1.26-.96-1.26-.78-.53.06-.52.06-.52.86.06 1.31.88 1.31.88.76 1.31 2 0.93 2.49.71.08-.55.3-.93.55-1.15-1.92-.22-3.94-.96-3.94-4.27 0-.95.34-1.72.89-2.33-.08-.22-.38-1.11.08-2.3 0 0 .73-.23 2.4.89a8.42 8.42 0 0 1 4.37 0c1.67-1.12 2.39-.88 2.39-.88.46 1.18.17 2.07.08 2.29.56.61.89 1.39.89 2.33 0 3.31-2.03 4.04-3.96 4.26.31.27.59.8.59 1.62v2.4c0 .23.15.5.59.41A8.7 8.7 0 0 0 12 3.8Z" fill="currentColor" />
    </svg>
  );
}

const metrics = [
  { value: "65+", label: "peer-reviewed publications", note: "Journal articles, conference papers, and book chapters." },
  { value: "5000+", label: "citations", note: "Across machine learning and applied AI." },
  { value: "24", label: "h-index", note: "From Google Scholar." },
  { value: "$300k+", label: "funding secured", note: "For research, labs, and conferences." },
];

const focusAreas = [
  {
    title: "AI for high-stakes applications",
    description:
      "Building and testing AI for areas like healthcare and finance, where a wrong decision affects real people.",
  },
  {
    title: "Interpretable AI for healthcare",
    description:
      "Machine learning for diagnosis, risk prediction, and clinical decision support, built so that clinicians can see how a model reached its answer.",
  },
  {
    title: "Applied machine learning",
    description:
      "Applying machine learning to real problems such as fraud detection, risk modelling, and decision support, and testing how well it works.",
  },
  {
    title: "Agentic AI & AI safety",
    description:
      "A newer focus: benchmarking large language models and AI agents, and making sure they are reliable and do what people intend, especially where mistakes are costly or can't be undone.",
  },
];

const publications = [
  {
    year: "2026",
    type: "Preprint",
    title:
      "Integration of Artificial Intelligence and Machine Learning into African Nutrition: Missed Opportunities for Public Health",
    authors:
      "Isabel Madzorera, Boma Levy-Braide, Tafadzwa Nyanhanda, Chinwe Obudulu, Biniyam Tesfaye Banjaw, Gugulethu Moyo, Mehreen Hai, and George Obaido",
    venue: "SSRN",
    href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7342920",
  },
  {
    year: "2025",
    type: "Review article",
    title: "Deep Convolutional Neural Networks in Medical Image Analysis: A Review",
    authors: "Ibomoiye Domor Mienye, Theo G. Swart, George Obaido, Matt Jordan, and Philip Ilono",
    venue: "Information, 16(3), 195",
  },
  {
    year: "2024",
    type: "Journal article",
    title:
      "Supervised Machine Learning in Drug Discovery and Development: Algorithms, Applications, Challenges, and Prospects",
    authors:
      "George Obaido, Ibomoiye Domor Mienye, Oluwaseun F. Egbelowo, Ikiomoye Douglas Emmanuel, Adeola Ogunleye, and collaborators",
    venue: "Machine Learning with Applications, 17, 100576",
  },
  {
    year: "2024",
    type: "Review article",
    title:
      "Recurrent Neural Networks: A Comprehensive Review of Architectures, Variants, and Applications",
    authors: "Ibomoiye Domor Mienye, Theo G. Swart, and George Obaido",
    venue: "Information, 15(9), 517",
  },
  {
    year: "2024",
    type: "Journal article",
    title:
      "An Improved Framework for Detecting Thyroid Disease using Filter-based Feature Selection and Stacking Ensemble",
    authors:
      "George Obaido, Okechinyere Achilonu, Blessing Ogbuokiri, Chimeremma Sandra Amadi, and collaborators",
    venue: "IEEE Access",
  },
  {
    year: "2023",
    type: "Book chapter",
    title: "Challenges to Effective AI Adoption and Implementation in Africa",
    authors: "Chinasa Okolo, Kehinde Aruleba, and George Obaido",
    venue: "Responsible AI in Africa: Challenges and Opportunities",
  },
  {
    year: "2021",
    type: "Conference paper",
    title: "Narratives and Counternarratives on Data Sharing in and for Africa",
    authors:
      "Rediet Abebe, Kehinde Aruleba, Sara Kingsley, George Obaido, Sekou Remy, and collaborators",
    venue: "ACM Conference on Fairness, Accountability, and Transparency (FAccT)",
  },
];

const timeline = [
  {
    years: "2024-Now",
    role: "Research Program Director",
    place: "College of Computing, Data Science and Society, UC Berkeley",
    summary:
      "Lead AI research programmes and develop interdisciplinary research projects.",
  },
  {
    years: "2022-2024",
    role: "Research Fellow",
    place: "Berkeley Institute for Data Science & Center for Human-Compatible Artificial Intelligence, UC Berkeley",
    summary:
      "Led research projects on data systems and data science for social good, including international collaborations.",
  },
  {
    years: "2021-2022",
    role: "Postdoctoral Research Fellow",
    place: "Department of Computer Science and Engineering, UC San Diego",
    summary:
      "Studied how students learn computing and what helps them succeed, using data analysis.",
  },
  {
    years: "2016-2021",
    role: "Senior Lecturer",
    place: "Pearson Education, South Africa",
    summary:
      "Taught networking, software engineering, systems, information systems, and internet programming.",
  },
];

const projectAreas = [
  {
    area: "AI safety and agents",
    projects: [
      {
        title: "InfoSecBench",
        description:
          "A 250-scenario benchmark that tests how large language models handle information security, from technical knowledge to resisting attacks.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/infosecbench" }],
      },
      {
        title: "NaijaRefuse-Bench",
        description:
          "A pilot benchmark that checks whether models wrongly refuse harmless requests written in Nigerian Pidgin, or in a mix of English and Pidgin.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/NaijaRefuse-Bench" }],
      },
      {
        title: "AI Safety Toolkit Hub",
        description:
          "A beginner's guide to testing AI models and agents for safety, with tutorials and a catalogue of 92 benchmarks, datasets, and tools.",
        links: [{ label: "Website", href: "https://rabeshi.github.io/AI-Safety-Toolkits/" }, { label: "Code", href: "https://github.com/rabeshi/AI-Safety-Toolkits" }],
      },
    ],
  },
  {
    area: "Healthcare AI",
    projects: [
      {
        title: "Medical Guardrail",
        description:
          "A safety layer for medical chatbots that removes personal details, keeps prompts on approved topics, and checks answers against trusted medical sources.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Guardrails-app" }],
      },
      {
        title: "Paratuberculosis image classification",
        description:
          "Classifies tissue images for Johne's disease in livestock by combining a Swin Transformer with texture features and XGBoost.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Paratuberculosis" }],
      },
    ],
  },
  {
    area: "Finance",
    projects: [
      {
        title: "Counterfactual explanations for credit risk",
        description:
          "Compares how the choice of model changes the advice given to loan applicants predicted to default, across five models and three credit datasets.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Counterfactuals-Credit-Risk" }],
      },
    ],
  },
  {
    area: "Public health and data",
    projects: [
      {
        title: "AfricWatch",
        description:
          "A public platform that maps WHO data on malaria and HPV across Africa, with forecasts and risk scores for health planners.",
        links: [{ label: "Live site", href: "https://africwatch.vercel.app/" }, { label: "Code", href: "https://github.com/rabeshi/AfricWatch" }],
      },
      {
        title: "Open South",
        description:
          "An open data platform for the Global South, which I presented at the Berkeley Institute for Data Science in 2023.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Open-South-data" }],
      },
    ],
  },
  {
    area: "Applied LLMs",
    projects: [
      {
        title: "Legal research assistant",
        description:
          "A chatbot that searches more than 4,000 South African Supreme Court of Appeal judgments and summarises the cases relevant to a question.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/SAlegalchat-bot" }],
      },
    ],
  },
  {
    area: "Research management",
    projects: [
      {
        title: "AI-Evidence Hub",
        description:
          "A prototype dashboard that helps African Science Granting Councils track grants, funding, project progress, and research outputs.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/AI-EvidenceHub" }],
      },
    ],
  },
];

const service = [
  "Associate Editor for Neural Processing Letters, Molecular Oncology, and International Journal of Data Analytics and Smart Education",
  "Reviewer for NSF/NAIRR Pilot, NeurIPS (Datasets & Benchmarks), Elsevier, IEEE, Springer, JMIR, and MDPI venues",
  "Executive Committee and Director of Operations, ACM EAAMO Conference (2021 - 2025)",
  "Host, Berkeley Data Science Toolbox Talk Series",
];

const certifications = [
  { short: "PSM", name: "Professional Scrum Master", issuer: "Scrum.org" },
  { short: "PSPO", name: "Professional Scrum Product Owner", issuer: "Scrum.org" },
  { short: "P2", name: "PRINCE2", issuer: "AXELOS / PeopleCert" },
  { short: "ITIL", name: "ITIL v4", issuer: "AXELOS / PeopleCert" },
  { short: "AZ", name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
];

const awards = [
  "Excellence in Advising and Student Services Award, UC Berkeley (2025)",
  "Best Paper Presentation Award, 6th ISCMI Conference (2019)",
  "Black in AI and ACM FAccT travel awards",
  "Postgraduate merit and research funding awards across MSc and PhD study",
];

function highlightGeorgeObaido(authors: string) {
  const parts = authors.split("George Obaido");

  return parts.flatMap((part, index) =>
    index < parts.length - 1
      ? [part, <strong key={`author-${index}`}>George Obaido</strong>]
      : [part]
  );
}

const socialLinks = [
  { label: "Email", href: "mailto:rabeshi.george@gmail.com", icon: <MailIcon /> },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=cCXONVYAAAAJ&hl=en&oi=ao", icon: <ScholarIcon /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/georgeobaido/", icon: <LinkedInIcon /> },
  { label: "GitHub", href: "https://github.com/rabeshi/", icon: <GitHubIcon /> },
];

export default function Page() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#home">
            George Obaido
          </a>
          <nav className="nav">
            <a href="#research">Research</a>
            <a href="#projects">Projects</a>
            <a href="#publications">Publications</a>
            <a href="#experience">Experience</a>
            <a href="#service">Service</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button button-dark header-download" href="/George_Obaido_Research_Scientist_CV.pdf" target="_blank" rel="noreferrer">
            Download CV
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">High-Stakes AI · Interpretable AI · Applied Machine Learning · Agentic AI &amp; AI Safety</p>
            <h1>
              Building trustworthy AI for when decisions matter.
            </h1>
            <p className="lead">
              I build and test machine learning systems for uses where mistakes are costly, such as
              clinical risk prediction and financial decisions. More recently, I have been benchmarking
              large language models and testing how safe and reliable they are.
            </p>
            <div className="hero-socials" aria-label="Profile links">
              {socialLinks.map((link) => (
                <a key={link.label} className="social-link" href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}>
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
            <div className="hero-note">
              <span className="note-label">Currently</span>
              <p>
                Research Program Director at UC Berkeley, where I lead AI research programmes.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-panel">
              <p className="portrait-caption">George Obaido, PhD · Research Leader</p>
              <div className="portrait-meta">
                <span>High-Stakes AI</span>
                <span>Interpretable AI</span>
                <span>Applied ML</span>
                <span>Agentic AI &amp; AI Safety</span>
              </div>
              <Image
                src="/george-hero-portrait.jpg"
                alt="George Obaido seated outdoors on a bench"
                width={1024}
                height={1536}
                priority
                className="portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="metrics wrap">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <span className="metric-value">{metric.value}</span>
            <h2>{metric.label}</h2>
            <p>{metric.note}</p>
          </article>
        ))}
      </section>

      <section className="section wrap" id="research">
        <div className="section-intro">
          <p className="kicker">Research Focus</p>
          <h2>Research interests across domains.</h2>
          <p>
            My work comes back to one question: how do we build machine learning systems that
            people can understand and rely on, in settings where mistakes matter?
          </p>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-intro">
          <p className="kicker">Projects</p>
          <h2>Work across AI safety, health, finance, and public data.</h2>
          <p>
            Benchmarks, tools, and platforms I've built. Most are open source on GitHub.
          </p>
        </div>
        <div className="project-areas">
          {projectAreas.map((group) => (
            <div className="project-area" key={group.area}>
              <h3 className="project-area-title">{group.area}</h3>
              <ul className="project-list">
                {group.projects.map((project) => (
                  <li className="project-item" key={project.title}>
                    <div className="project-item-head">
                      <h4>{project.title}</h4>
                      <span className="project-links">
                        {project.links.map((link) => (
                          <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </span>
                    </div>
                    <p>{project.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section publication-section" id="publications">
        <div className="wrap">
          <div className="section-intro section-intro-inline">
            <div>
              <p className="kicker">Publications</p>
              <h2>Selected papers</h2>
            </div>
            <a className="text-link" href="https://scholar.google.com/citations?user=cCXONVYAAAAJ&hl=en&oi=ao" target="_blank" rel="noreferrer">
              View full profile
            </a>
          </div>
          <div className="publication-list">
            {publications.map((item) => (
              <article className="publication-card" key={item.title}>
                <div className="publication-topline">
                  <span>{item.year}</span>
                  <span>{item.type}</span>
                </div>
                <h3>
                  {item.href ? (
                    <a className="publication-link" href={item.href} target="_blank" rel="noreferrer">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="publication-authors">{highlightGeorgeObaido(item.authors)}</p>
                <p className="publication-venue">{item.venue}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" id="experience">
        <div className="section-intro">
          <p className="kicker">Experience</p>
          <h2>Research, leadership, and teaching roles.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item, index) => {
            const isCurrent = item.years.endsWith("Now");
            return (
              <article
                className={`timeline-item${isCurrent ? " is-current" : ""}`}
                key={`${item.years}-${item.role}`}
                style={{ "--i": index } as React.CSSProperties}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-years">{item.years}</span>
                    {isCurrent && <span className="timeline-badge">Current</span>}
                  </div>
                  <div className="timeline-content">
                    <h3>{item.role}</h3>
                    <p className="timeline-place">{item.place}</p>
                    <p>{item.summary}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section dual-section" id="service">
        <div className="wrap dual-grid">
          <article className="panel">
            <p className="kicker">Service</p>
            <h2>Professional service</h2>
            <ul className="bullet-list">
              {service.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="panel">
            <p className="kicker">Recognition</p>
            <h2>Awards</h2>
            <ul className="bullet-list">
              {awards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section wrap" id="certifications">
        <div className="section-intro">
          <p className="kicker">Certifications</p>
          <h2>Project management, IT service, and cloud certifications.</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card" key={cert.name}>
              <span className="cert-badge" aria-hidden="true">{cert.short}</span>
              <div>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="contact">
        <div className="contact-banner">
          <div>
            <p className="kicker">Contact</p>
            <h2>Get in touch about research collaborations, talks, or mentoring.</h2>
          </div>
          <div className="contact-links">
            <a href="mailto:rabeshi.george@gmail.com">rabeshi.george@gmail.com</a>
            <a href="/George_Obaido_Research_Scientist_CV.pdf" target="_blank" rel="noreferrer">
              Curriculum vitae
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
