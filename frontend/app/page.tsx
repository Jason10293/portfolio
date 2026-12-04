import React from "react";
import Terminal from "../components/Terminal";

// Each entry gets one tone from the palette in index.html. Components read it
// through the --tone CSS variable, so the same classes tint every card.
type Tone = "olive" | "ochre" | "clay" | "dusk" | "plum" | "sea";

const tone = (t: Tone) => ({ "--tone": `var(--${t})` } as React.CSSProperties);

type Role = {
  company: string;
  monogram: string;
  team: string;
  title: string;
  years: string;
  tone: Tone;
};

type Project = {
  name: string;
  stack: string[];
  years: string;
  description: string;
  link?: string;
  tone: Tone;
  icon: React.ReactNode;
};

const Icon = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const SproutIcon = () => (
  <Icon>
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </Icon>
);

const CoinsIcon = () => (
  <Icon>
    <circle cx="8" cy="8" r="6" />
    <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
    <path d="M7 6h1v4" />
    <path d="m16.71 13.88.7.71-2.82 2.82" />
  </Icon>
);

const GridIcon = () => (
  <Icon>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </Icon>
);

const CubeIcon = () => (
  <Icon>
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
    <path d="m3.3 7 8.7 5 8.7-5" />
    <path d="M12 22V12" />
  </Icon>
);

const ChatIcon = () => (
  <Icon>
    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    <path d="M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.5-1 1.3-2.5 1.5-2.5.6-2.5 1.5 1 1.5 2.5 1.5 2.5-.5 2.5-1.5" />
  </Icon>
);

const ArrowIcon = () => (
  <svg
    viewBox="0 0 24 24"
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const experience: Role[] = [
  {
    company: "Patry Group Inc.",
    monogram: "PG",
    team: "Operations",
    title: "Software Engineering Intern",
    years: "2026 – now",
    tone: "sea",
  },
  {
    company: "Husky Technologies",
    monogram: "HT",
    team: "Hot Runner Controls",
    title: "Software Engineering Intern",
    years: "2026",
    tone: "clay",
  },
];

const bonsai: Project = {
  name: "Bonsai",
  stack: ["Next.js", "TypeScript", "Go", "PostgreSQL"],
  years: "2025 – 2026",
  link: "https://www.bonsaistudy.com/",
  description: "Built Bonsai 🪴",
  tone: "olive",
  icon: <SproutIcon />,
};

const personalProjects: Project[] = [
  {
    name: "LoL Match Ledger",
    stack: ["TypeScript", "SQLite"],
    years: "2026 – now",
    description:
      "Building a double-entry ledger that turns Riot Games API match events into transactions tracking gold earned and spent in League of Legends.",
    tone: "ochre",
    icon: <CoinsIcon />,
  },
  {
    name: "Worlds Bingo",
    stack: ["Ruby on Rails", "PostgreSQL"],
    years: "2026 – now",
    description:
      "Building a real-time multiplayer bingo app to play along with the League of Legends World Championship.",
    tone: "clay",
    icon: <GridIcon />,
  },
  {
    name: "Cubing Coach",
    stack: ["Next.js", "TypeScript", "Python", "Supabase"],
    years: "2026 – now",
    link: "https://github.com/Jason10293/cubing-coach",
    description:
      "Built a training app that connects to smart Rubik's cubes, replays every solve, and gives coaching on move efficiency and pauses.",
    tone: "dusk",
    icon: <CubeIcon />,
  },
  {
    name: "Budget Agent",
    stack: ["JavaScript", "Node.js", "OpenAI"],
    years: "2026 – now",
    link: "https://github.com/Jason10293/budget-agent",
    description:
      "Built an iMessage budgeting assistant that logs expenses to Google Sheets and answers questions about your spending.",
    tone: "plum",
    icon: <ChatIcon />,
  },
];

const contacts: { label: string; href: string; tone: Tone }[] = [
  { label: "GitHub", href: "https://github.com/Jason10293", tone: "dusk" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/29jason-wu/", tone: "sea" },
  { label: "Email", href: "mailto:jason.wu@queensu.ca", tone: "clay" },
];

const SectionHeading = ({ children, t }: { children: React.ReactNode; t: Tone }) => (
  <h2 className="flex items-center gap-2 text-[13px] font-medium text-ink-2 mb-4" style={tone(t)}>
    <span className="w-1.5 h-1.5 rounded-full bg-[rgb(var(--tone))]" aria-hidden="true" />
    {children}
  </h2>
);

const IconTile = ({ children, size = "md" }: { children: React.ReactNode; size?: "md" | "lg" }) => (
  <span
    className={`shrink-0 inline-flex items-center justify-center rounded-2xl transition-transform duration-300 ease-out bg-[rgb(var(--tone))] text-canvas shadow-sm shadow-[rgb(var(--tone)/0.3)] group-hover:-rotate-6 group-hover:scale-105 group-focus-visible:-rotate-6 group-focus-visible:scale-105 ${
      size === "lg" ? "w-14 h-14 [&_svg]:w-7 [&_svg]:h-7" : "w-10 h-10"
    }`}
  >
    {children}
  </span>
);

const Badges = ({ stack }: { stack: string[] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Built with">
    {stack.map((tech) => (
      <li
        key={tech}
        className="px-2.5 py-1 rounded-full text-[12px] text-ink bg-[rgb(var(--tone)/0.16)]"
      >
        {tech}
      </li>
    ))}
  </ul>
);

const cardBase =
  "group relative flex rounded-3xl border transition-all duration-300 ease-out bg-[rgb(var(--tone)/0.09)] border-[rgb(var(--tone)/0.22)] hover:-translate-y-0.5 hover:bg-[rgb(var(--tone)/0.14)] hover:border-[rgb(var(--tone)/0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--tone)/0.5)]";

// Wraps a card in a link when it has one, so the whole card is clickable.
const CardShell = ({
  project,
  className,
  children,
}: {
  project: Project;
  className: string;
  children: React.ReactNode;
}) =>
  project.link ? (
    <a href={project.link} target="_blank" rel="noreferrer" className={className} style={tone(project.tone)}>
      {children}
    </a>
  ) : (
    <div className={className} style={tone(project.tone)}>
      {children}
    </div>
  );

const LinkArrow = () => (
  <span className="text-[rgb(var(--tone))] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:translate-y-0 transition-all duration-300">
    <ArrowIcon />
  </span>
);

// Signature detail: hovering a card lifts it, tilts its colored icon tile
// and slides in the link arrow.
const ProjectCard = ({ project }: { project: Project }) => (
  <CardShell project={project} className={`${cardBase} flex-col p-6 h-full`}>
    <div className="flex items-start justify-between gap-4">
      <IconTile>{project.icon}</IconTile>
      <span className="text-[12px] text-ink-2 tabular-nums">{project.years}</span>
    </div>
    <h3 className="mt-5 flex items-center gap-1.5 text-[17px] font-semibold text-ink">
      {project.name}
      {project.link && <LinkArrow />}
    </h3>
    <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{project.description}</p>
    <div className="mt-auto pt-5">
      <Badges stack={project.stack} />
    </div>
  </CardShell>
);

const FeaturedCard = ({ project }: { project: Project }) => (
  <CardShell project={project} className={`${cardBase} flex-col sm:flex-row sm:items-center gap-5 p-6 sm:p-8`}>
    <IconTile size="lg">{project.icon}</IconTile>
    <div className="min-w-0 flex-1">
      <div className="flex items-baseline gap-4">
        <h3 className="flex items-center gap-1.5 text-[20px] font-semibold tracking-tight text-ink">
          {project.name}
          {project.link && <LinkArrow />}
        </h3>
        <span className="ml-auto text-[12px] text-ink-2 tabular-nums">{project.years}</span>
      </div>
      <p className="mt-1 text-[15px] text-ink-2">
        {project.description}
      </p>
      <div className="mt-4">
        <Badges stack={project.stack} />
      </div>
    </div>
  </CardShell>
);

const Page = () => (
  <div className="space-y-16 animate-[fadeIn_0.5s_ease-out]">
    <nav aria-label="Contact" className="-mt-8 flex flex-wrap gap-2">
      {contacts.map(({ label, href, tone: t }) => (
        <a
          key={label}
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          style={tone(t)}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full border border-line bg-surface text-[14px] text-ink-2 hover:text-ink hover:border-[rgb(var(--tone)/0.5)] hover:bg-[rgb(var(--tone)/0.08)] transition-colors"
        >
          <span className="w-2 h-2 rounded-full bg-[rgb(var(--tone))]" aria-hidden="true" />
          {label}
        </a>
      ))}
    </nav>

    <section>
      <SectionHeading t="sea">Experience</SectionHeading>
      <ul className="space-y-2">
        {experience.map((role) => (
          <li
            key={role.company}
            style={tone(role.tone)}
            className="flex items-center gap-4 p-4 -mx-4 rounded-2xl hover:bg-surface transition-colors"
          >
            <span className="shrink-0 w-11 h-11 rounded-2xl inline-flex items-center justify-center text-[14px] font-semibold tracking-tight bg-[rgb(var(--tone)/0.14)] text-[rgb(var(--tone))]">
              {role.monogram}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[17px] font-medium text-ink">{role.company}</p>
              <p className="mt-0.5 text-[14px] text-ink-2">
                {role.title}
                <span className="ml-2 inline-block px-2 py-0.5 rounded-full text-[12px] text-ink bg-[rgb(var(--tone)/0.12)]">
                  {role.team}
                </span>
              </p>
            </div>
            <span className="shrink-0 self-start mt-1 text-[13px] text-ink-2 tabular-nums">
              {role.years}
            </span>
          </li>
        ))}
      </ul>
    </section>

    <section>
      <SectionHeading t="olive">Club projects</SectionHeading>
      <FeaturedCard project={bonsai} />
    </section>

    <section>
      <SectionHeading t="ochre">Personal projects</SectionHeading>
      <div className="grid gap-4 md:grid-cols-2">
        {personalProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>

    <section>
      <SectionHeading t="plum">Terminal</SectionHeading>
      <Terminal />
    </section>

    <footer className="pt-8 border-t border-line flex justify-between text-[13px] text-ink-3">
      <span>© {new Date().getFullYear()} Jason Wu</span>
      <span>
        Kingston, ON ·{" "}
        {new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </span>
    </footer>
  </div>
);

export default Page;
