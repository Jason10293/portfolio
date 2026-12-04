import React from "react";
import Terminal from "../components/Terminal";

type Project = {
  name: string;
  stack: string;
  year: string;
  description: string;
  link?: string;
};

type ProjectSection = {
  title: string;
  projects: Project[];
};

const TechBadge = ({ tech }: { tech: string }) => (
  <span className="inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
    {tech.trim()}
  </span>
);

const ProjectCard = ({
  project,
  primaryText,
  secondaryText,
  accentText,
}: {
  project: Project;
  primaryText: string;
  secondaryText: string;
  accentText: string;
}) => (
  <article className="group">
    <div className="flex items-baseline justify-between mb-2">
      <h3
        className={`font-medium text-base ${primaryText} group-hover:text-neutral-600 dark:group-hover:text-neutral-200 transition-colors`}
      >
        <span className="flex items-center gap-2">
          {project.name}
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-neutral-400 dark:text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
              aria-label={`Open ${project.name}`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
              >
                <path d="M7 7h10v10" />
                <path d="M7 17 17 7" />
              </svg>
            </a>
          )}
        </span>
      </h3>
      <span className={`${accentText} text-xs`}>{project.year}</span>
    </div>
    <div className="pl-4 border-l border-neutral-200 dark:border-neutral-800 ml-1">
      <p className={`${secondaryText} mb-2 leading-relaxed max-w-2xl`}>
        {project.description}
      </p>
      <div className="flex flex-wrap gap-1.5 mt-3">
        {project.stack.split(",").map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
      </div>
    </div>
  </article>
);

const Page = () => {
  const primaryText = "text-neutral-900 dark:text-neutral-100";
  const secondaryText = "text-neutral-500 dark:text-neutral-400";
  const accentText = "text-neutral-400 dark:text-neutral-500";

  const projectSections: ProjectSection[] = [
    {
      title: "club projects",
      projects: [
        {
          name: "Bonsai - Language Learning Platform",
          stack: "React, Next.js, TypeScript, React Query, Zustand, Tailwind CSS, Golang, PostgreSQL",
          year: "2025 - 2026",
          link: "https://www.bonsaistudy.com/",
          description: `Built a production AI-powered language learning platform with a cross-functional team of 12 in QTMA, Queen's student-led startup incubator.
          Developed the user flow, including onboarding, plan generation, lesson navigation, and attempt history, and built the user access system.`,
        },
      ],
    },
    {
      title: "personal projects",
      projects: [
        {
          name: "LoL Match Ledger",
          stack: "TypeScript, Fastify, Prisma, SQLite",
          year: "2026 - present",
          description: `Building a double-entry ledger that tracks gold earned and spent in League of Legends matches.
            Kept the data consistent with atomic transaction posting, balanced debits and credits, and reversals.
            Turns Riot Games API data from 7 match event types into ledger transactions.`,
        },
        {
          name: "Worlds Bingo",
          stack: "Ruby, Ruby on Rails, PostgreSQL, Tailwind CSS",
          year: "2026 - present",
          description: `Building a real-time multiplayer bingo app to play along with the League of Legends World Championship.
            Designed a PostgreSQL schema for rooms, players, and cards with unique indexes and foreign keys.`,
        },
        {
          name: "Cubing Coach",
          stack:
            "Next.js, TypeScript, Python, Supabase, Web Bluetooth, Ollama, Docker",
          year: "2026 - present",
          link: "https://github.com/Jason10293/cubing-coach",
          description: `Built a local-first CFOP training app that connects to GAN smart cubes, captures every turn, and reconstructs solves for interactive replay.
            Developed deterministic analysis for phase splits, move efficiency, pauses, and search habits, then surfaced evidence-linked coaching alongside progress tracking and optional private AI explanations.`,
        },
        {
          name: "Budget Agent",
          stack:
            "Node.js, Express.js, OpenAI, Sendblue, Google Sheets, Zod",
          year: "2026 - present",
          link: "https://github.com/Jason10293/budget-agent",
          description: `Built an iMessage budgeting assistant that records expenses to Google Sheets and answers questions about totals, merchants, categories, largest purchases, and recent spending.
            Added intent routing, structured tool calling, typing indicators, and multi-turn clarification so incomplete expense messages can be resolved conversationally before being saved.`,
        },
        {
          name: "Cloud Code Snippet Sharing Platform",
          stack:
            "React, Express.js, JavaScript, Python, PostgreSQL, AWS Lambda, Docker, GitHub Actions",
          year: "2026",
          link: "https://github.com/Jason10293/code-snippets",
          description: `Built a full-stack code snippet manager allowing users to store, organize, and execute code snippets in multiple languages.
            Leveraged AWS Lambda and SAM for serverless isolated code execution.
            Set up an automated CI/CD pipeline with GitHub Actions and Docker to test builds and deploy images on each commit.
            Engineered a RESTful API using Node.js and PostgreSQL with full CRUD functionality via raw SQL queries.`,
        },
        {
          name: "PokePrice - Pokemon Higher Lower",
          stack: "Next.js, TypeScript, Golang, PostgreSQL, Docker, Auth.js",
          year: "2025 - 2026",
          link: "https://github.com/Jason10293/Pokemon-Higher-Lower",
          description: `Built a full-stack higher or lower guessing game using real Pokemon TCG card market prices.
            Designed a Go backend API with chi router and PostgreSQL for serving over a thousand cards,
            and a Next.js frontend with Auth.js authentication, Framer Motion animations, and responsive card layouts.`,
        },
        {
          name: "GO Backend API",
          stack: "Golang, PostgreSQL",
          year: "2025",
          description: `Built a modular Go e-commerce API with versioned routes, JWT auth, and role based user and product management.
            Integrated PostgreSQL through sqlc with automated migrations for safer, type checked queries.
             Reached over eighty percent test coverage using interface driven design, httptest mocks, and streamlined build workflows.`,
        },
        {
          name: "Redis Clone",
          stack: "C",
          year: "2024",
          description: `Built a Redis inspired high-performance in-memory key value store with durable append only persistence and optimized data structures. 
            Added a full Criterion test suite to validate behavior and edge cases.
             Improved performance by about fifty percent by profiling with Valgrind and eliminating memory leaks.`,
        },
      ],
    },
  ];

  return (
    <div className="space-y-24 animate-[fadeIn_0.5s_ease-in-out]">
      {/* About Me */}
      <section>
        <p className={`${secondaryText} leading-relaxed max-w-2xl`}>
          {/* Replace this with your own bio */}
          Computer Science student at Queen's University and software
          engineering intern at Patry Group, previously at Husky Technologies.
          I love building full-stack applications. Amateur volleyball and
          badminton player, and addicted to solving 3x3s.
        </p>
        {/* Contact Links */}
        <div className="flex gap-4 text-xs uppercase tracking-widest mt-6">
          <a
            href="https://github.com/Jason10293"
            target="_blank"
            className="transition-colors border-b border-transparent hover:border-current text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
          >
            Github
          </a>
          <a
            href="https://www.linkedin.com/in/29jason-wu/"
            target="_blank"
            className="transition-colors border-b border-transparent hover:border-current text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="mailto:jason.wu@queensu.ca"
            target="_blank"
            className="transition-colors border-b border-transparent hover:border-current text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
          >
            Email
          </a>
        </div>
      </section>

      <section className="mt-0 space-y-10">
        {projectSections.map(({ title, projects }) => (
          <div key={title}>
            <h2
              className={`text-xs uppercase tracking-widest ${accentText} mb-10`}
            >
              {title}
            </h2>
            <div className="space-y-12">
              {projects.map((project) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  primaryText={primaryText}
                  secondaryText={secondaryText}
                  accentText={accentText}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* AI Terminal */}
      <section>
        <div className="flex items-center gap-2 mb-8">
          <h2 className={`text-xs uppercase tracking-widest ${accentText}`}>
            Terminal
          </h2>
          <div className="h-px bg-neutral-200 dark:bg-neutral-800 flex-grow"></div>
        </div>
        <Terminal />
      </section>

      <footer className={`text-xs ${accentText} pt-12 flex justify-between`}>
        <span>© {new Date().getFullYear()}</span>
        <span>
          Local Time:{" "}
          {new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      </footer>
    </div>
  );
};

export default Page;
