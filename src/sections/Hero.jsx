
import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container";

function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 min-h-[calc(100svh-64px)] pt-16 pb-20 transition-colors duration-400 sm:pt-20 sm:pb-24 lg:flex lg:items-center lg:py-20"
    >
      <Container>
        <div className="max-w-4xl">
          {/* Small introduction above the main heading */}
          <div className="mb-8 flex items-center gap-3">
            <span className="h-px w-8 bg-blue-600" />

            <p className="text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
              FRONTEND DEVELOPER
            </p>
          </div>

          {/* Main introduction */}
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl dark:text-white">
            I build responsive and reliable web experiences.
          </h1>

          {/* Brief professional introduction */}
          <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg dark:text-zinc-400">
            I develop modern web applications using React, JavaScript and
            Tailwind CSS, with a focus on clean code, usability and maintainable
            interfaces.
          </p>

          {/* Main actions */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              View Projects
              <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 px-5 py-3 text-sm font-medium text-zinc-800 transition-colors duration-200 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Get in touch
            </a>
          </div>

          {/* Professional profile links */}
          <div className="mt-12 flex items-center gap-5">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-white"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
