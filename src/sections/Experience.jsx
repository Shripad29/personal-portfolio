import Container from "../components/Container";

const experiences = [
  {
    number: "01",
    role: "Frontend Developer",
    company: "MyTwin Lab",
    period: "2024 – Present",
    type: "Frontend Development",
    description:
      "Worked on user-facing interfaces for a digital healthcare and diabetes-care platform.",
    responsibilities: [
      "Developed and maintained web interfaces using React.js, JavaScript, HTML5 and CSS3.",
      "Worked on responsive layouts and user interface implementation.",
      "Focused on writing reusable components and maintaining consistent UI.",
    ],
    technologies: ["React.js", "JavaScript", "HTML5", "CSS3"],
  },
  {
    number: "02",
    role: "Freelance Graphic & UI Designer",
    company: "Independent",
    period: "2017 – 2024",
    type: "Freelance",
    description:
      "Worked on graphic design and user interface design projects, developing an understanding of visual communication and layout.",
    responsibilities: [
      "Worked on graphic and visual design requirements.",
      "Created user interface designs with attention to layout and usability.",
      "Worked with different visual styles and design requirements.",
    ],
    technologies: ["Graphic Design", "UI Design", "Canva"],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-zinc-200 py-24 transition-colors duration-400 dark:border-zinc-800"
    >
      <Container>
        {/* Section introduction */}
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
            EXPERIENCE
          </p>

          <h2
            id="experience-heading"
            className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
          >
            My professional journey.
          </h2>

          <p className="mt-5 text-base leading-7 text-zinc-600 dark:text-zinc-400">
            My experience across frontend development, interface design and
            building user-focused digital experiences.
          </p>
        </div>

        {/* Experience entries */}
        <div className="mt-14">
          {experiences.map((item) => (
            <article
              key={item.number}
              className="grid grid-cols-1 gap-6 border-t border-zinc-200 py-9 md:grid-cols-[0.8fr_1.2fr] md:gap-12 dark:border-zinc-800"
            >
              {/* Role and company */}
              <div>
                <span className="text-sm text-zinc-400 dark:text-zinc-500">
                  {item.number} / EXPERIENCE
                </span>

                <h3 className="mt-4 text-xl font-semibold text-zinc-900 dark:text-white">
                  {item.role}
                </h3>

                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">
                  {item.company}
                </p>

                <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-500">
                  {item.period}
                </p>

                <span className="mt-5 inline-block rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                  {item.type}
                </span>
              </div>

              {/* Responsibilities and technologies */}
              <div>
                <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  {item.description}
                </p>

                <h4 className="mt-7 text-sm font-semibold text-zinc-900 dark:text-white">
                  Responsibilities
                </h4>

                <ul className="mt-4 space-y-3">
                  {item.responsibilities.map((responsibility) => (
                    <li
                      key={responsibility}
                      className="flex items-start gap-3 text-base leading-7 text-zinc-600 dark:text-zinc-400"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
                      {responsibility}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-7 text-sm font-semibold text-zinc-900 dark:text-white">
                  Technologies & Skills
                </h4>

                <div className="mt-3 flex flex-wrap gap-2">
                  {item.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-zinc-200 px-3 py-2 text-sm text-zinc-700 dark:border-zinc-700 dark:text-zinc-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Experience;
