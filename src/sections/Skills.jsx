
import Container from "../components/Container";

const skillGroups = [
  {
    number: "01",
    title: "Languages",
    skills: ["JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    number: "02",
    title: "Frontend Development",
    skills: ["React.js", "Tailwind CSS", "Responsive Design"],
  },
  {
    number: "03",
    title: "Development Tools",
    skills: ["Vite", "Git", "GitHub", "npm"],
  },
  {
    number: "04",
    title: "Testing & Visualization",
    skills: ["Vitest", "React Testing Library", "Recharts"],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-t border-zinc-200 py-24 transition-colors duration-400 dark:border-zinc-800"
    >
      <Container>
        {/* Section introduction */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
            TECHNICAL EXPERTISE
          </p>

          <h2
            id="skills-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
          >
            Technologies I work with.
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            My technical toolkit for building responsive,
            maintainable and user-focused web applications.
          </p>
        </div>

        {/* Skill categories */}
        <div className="mt-14 grid grid-cols-1 gap-0 border-t border-zinc-200 sm:grid-cols-2 dark:border-zinc-800">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="border-b border-zinc-200 py-8 sm:px-6 sm:even:border-l dark:border-zinc-800"
            >
              <div className="flex items-center gap-3">
                <span className="text-sm text-zinc-400 dark:text-zinc-500">
                  {group.number}
                </span>

                <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
                  {group.title}
                </h3>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Skills;
