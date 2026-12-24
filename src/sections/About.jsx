import Container from "../components/Container";

const focusAreas = [
  {
    number: "01",
    title: "Frontend Development",
    description: "Building responsive interfaces with React and modern JavaScript.",
  },
  {
    number: "02",
    title: "Component Architecture",
    description: "Writing reusable components and keeping application code maintainable.",
  },
  {
    number: "03",
    title: "User Interface",
    description: "Creating consistent layouts with attention to usability and detail.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="border-t border-zinc-200 py-24 transition-colors duration-400 dark:border-zinc-800"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-16">

          {/* Section heading */}
          <div>
            <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
              ABOUT
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
              A little about my work.
            </h2>
          </div>

          {/* Introduction */}
          <div>
            <p className="text-lg leading-8 text-zinc-700 dark:text-zinc-300">
              I'm a frontend developer focused on building
              responsive and user-friendly web applications.
              I work primarily with React, JavaScript and
              modern CSS technologies.
            </p>

            <p className="mt-5 text-base leading-8 text-zinc-600 dark:text-zinc-400">
              I enjoy working on interfaces that are clear,
              functional and easy to maintain. My approach
              involves understanding requirements, breaking
              them into smaller components and building
              solutions with reusable code.
            </p>

            <p className="mt-5 text-base leading-8 text-zinc-600 dark:text-zinc-400">
              I'm also interested in building data-driven
              interfaces, which is reflected in my work on
              FinPulse, a fintech transaction dashboard.
            </p>
          </div>

        </div>

        {/* Areas of focus */}
        <div className="mt-20 grid grid-cols-1 border-t border-zinc-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800">

          {focusAreas.map((item) => (
            <div
              key={item.number}
              className="border-b border-zinc-200 py-7 sm:px-5 lg:border-b-0 lg:border-r lg:first:pl-0 lg:last:border-r-0 dark:border-zinc-800"
            >
              <span className="text-sm text-zinc-400 dark:text-zinc-500">
                {item.number}
              </span>

              <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">
                {item.description}
              </p>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
}

export default About;
