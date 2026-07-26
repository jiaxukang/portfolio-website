import { FaGithub } from "react-icons/fa";
import { BsLinkedin } from "react-icons/bs";
import { MdOutlineEmail } from "react-icons/md";

const permalinks = [
  { href: "#header", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const socials = [
  { href: "https://www.linkedin.com/in/felix-ken/", icon: <BsLinkedin />, label: "LinkedIn" },
  { href: "https://github.com/jiaxukang", icon: <FaGithub />, label: "GitHub" },
  { href: "mailto:kangjiaxu0605@gmail.com", icon: <MdOutlineEmail />, label: "Email" },
];

const Footer = () => {
  return (
    <footer className="mt-28 border-t border-cyan/10 bg-space-raised/40 py-12 text-center backdrop-blur-md">
      <a
        href="#header"
        className="font-display text-2xl font-semibold text-gradient"
      >
        Felix Ken
      </a>
      <ul className="mt-6 flex flex-wrap justify-center gap-6 max-sm:flex-col max-sm:gap-3">
        {permalinks.map(({ href, label }) => (
          <li key={href}>
            <a
              href={href}
              className="text-sm text-ink-secondary transition-colors duration-300 hover:text-cyan"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center gap-3">
        {socials.map(({ href, icon, label }) => (
          <a
            key={href}
            href={href}
            aria-label={label}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cyan/15 bg-space-raised/60 p-3 text-ink-secondary transition-all duration-300 hover:border-cyan/50 hover:text-cyan hover:shadow-glow-sm"
          >
            {icon}
          </a>
        ))}
      </div>

      <div className="mt-8 text-xs text-ink-muted">
        <small>&copy; Felix Ken. All rights reserved.</small>
      </div>
    </footer>
  );
};

export default Footer;
