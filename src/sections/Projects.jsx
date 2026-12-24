import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container";

// Project details are kept separate from the layout.
const project = {
  number: "01",
  name: "FinPulse",
  category: "B2B Fintech Dashboard",
  description:
    "A transaction analytics dashboard designed to help users monitor payment activity, understand transaction performance and track revenue trends through a structured interface.",
  overview:
    "Built with React and JavaScript, the dashboard processes generated transaction data and presents key business metrics through reusable UI components and interactive charts.",
  repositoryUrl: "https://github.com/Shripad29/FinPulse",
  liveDemoUrl: "https://getfinpulse.vercel.app/",
  features: [
    "Transaction overview with KPI cards",
    "Payment status breakdown",
    "Revenue trend visualization",
    "Daily transaction volume analysis",
    "Generated dataset of 1,000 transactions",
  ],
  technologies: [
    "React.js",
    "JavaScript (ES6+)",
    "Tailwind CSS",
    "Recharts",
    "Vite",
  ],
  metrics: [
    { value: "1,000", label: "Total transactions" },
    { value: "750", label: "Successful payments" },
    { value: "75%", label: "Payment success rate" },
  ],
};

function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-zinc-200 py-24 transition-colors duration-400 dark:border-zinc-800"
    >
      <Container>
        {/* Section introduction */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
            SELECTED WORK
          </p>

          <h2
            id="projects-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
          >
            Projects I've worked on.
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            A selection of projects where I've applied frontend development
            concepts to build functional web interfaces.
          </p>
        </div>

        {/* Featured project */}
        <article className="mt-14 overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800">
          {/* Project heading */}
          <div className="border-b border-zinc-200 p-6 sm:p-8 dark:border-zinc-800">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-zinc-400 dark:text-zinc-500">
                PROJECT {project.number}
              </span>

              <span className="text-sm text-zinc-500 dark:text-zinc-400">
                {project.category}
              </span>
            </div>

            <h3 className="mt-6 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              {project.name}
            </h3>

            <p className="mt-3 max-w-3xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
          </div>

          {/* Project information */}
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
            {/* Overview and features */}
            <div className="p-6 sm:p-8">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
                Project overview
              </h4>

              <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                {project.overview}
              </p>

              <h4 className="mt-9 text-sm font-semibold text-zinc-900 dark:text-white">
                Key features
              </h4>

              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-base leading-7 text-zinc-600 dark:text-zinc-400"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                    {feature}
                  </li>
                ))}
              </ul>

              <h4 className="mt-9 text-sm font-semibold text-zinc-900 dark:text-white">
                Technologies
              </h4>

              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Project metrics */}
            <div className="border-t border-zinc-200 bg-zinc-50 p-6 sm:p-8 lg:border-l lg:border-t-0 dark:border-zinc-800 dark:bg-zinc-900/40">
              <h4 className="text-sm font-semibold text-zinc-900 dark:text-white">
                Dashboard metrics
              </h4>

              <p className="mt-2 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                Sample metrics generated from the project's mock transaction
                dataset.
              </p>

              <div className="mt-8 space-y-6">
                {project.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="border-b border-zinc-200 pb-5 last:border-0 dark:border-zinc-800"
                  >
                    <p className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
                      {metric.value}
                    </p>

                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Project links */}

          {/* Project links */}
          <div className="flex flex-wrap gap-3 border-t border-zinc-200 p-6 dark:border-zinc-800 sm:p-8">
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              Live Demo
              <ArrowUpRight size={16} />
            </a>

            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-800 transition-colors duration-200 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              View Repository
              <ArrowUpRight size={16} />
            </a>
          </div>
        </article>
      </Container>
    </section>
  );
}

export default Projects;
