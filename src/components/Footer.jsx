import Container from "./Container";

function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-zinc-50 py-7 transition-colors duration-400 dark:border-zinc-800 dark:bg-zinc-900">
      <Container>
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Shripad. All rights reserved.
          </p>

          <a
            href="#home"
            aria-label="Back to top of page"
            className="text-sm font-medium text-zinc-600 transition-colors duration-400 hover:text-blue-600 dark:text-zinc-400 dark:hover:text-blue-400"
          >
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
