import { ArrowUpRight } from "lucide-react";
import Container from "../components/Container";

const contactLinks = [
  {
    label: "Email",
    value: "mahindrakarshripad@gmail.com",
    href: "mailto:mahindrakarshripad@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "View LinkedIn profile",
    href: "https://www.linkedin.com/in/shrimahi28/",
  },
  {
    label: "GitHub",
    value: "View GitHub profile",
    href: "https://github.com/Shripad29",
  },
];

function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-zinc-200 py-24 transition-colors duration-400 dark:border-zinc-800"
    >
      <Container>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1fr_1fr] md:gap-16">
          {/* Contact introduction */}
          <div>
            <p className="text-sm font-medium tracking-wide text-blue-600 dark:text-blue-400">
              GET IN TOUCH
            </p>

            <h2
              id="contact-heading"
              className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
            >
              Let's discuss an opportunity.
            </h2>

            <p className="mt-5 max-w-md text-base leading-8 text-zinc-600 dark:text-zinc-400">
              I'm open to frontend development opportunities and professional
              conversations about building web applications.
            </p>
          </div>

          {/* Contact links */}
          <div className="border-t border-zinc-200 dark:border-zinc-800">
            {contactLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Email" ? undefined : "_blank"}
                rel={item.label === "Email" ? undefined : "noopener noreferrer"}
                className="group flex items-center justify-between gap-4 border-b border-zinc-200 py-5 dark:border-zinc-800"
              >
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">
                    {item.label}
                  </h3>

                  <p className="mt-1 text-[15px] text-zinc-500 dark:text-zinc-400">
                    {item.value}
                  </p>
                </div>

                <ArrowUpRight
                  size={19}
                  className="shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Contact;
