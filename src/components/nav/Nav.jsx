import { motion } from 'framer-motion';
import { AiOutlineHome, AiOutlineUser } from 'react-icons/ai';
import { BiBriefcase, BiMessageSquareDetail } from 'react-icons/bi';
import { RiCodeBoxLine, RiStackLine } from 'react-icons/ri';
import { TbCertificate } from 'react-icons/tb';
import { useActiveSection } from '../../lib/useActiveSection';

const links = [
  { href: '#header', icon: <AiOutlineHome />, label: 'Home' },
  { href: '#about', icon: <AiOutlineUser />, label: 'About' },
  { href: '#work', icon: <BiBriefcase />, label: 'Work Experience' },
  { href: '#portfolio', icon: <RiCodeBoxLine />, label: 'Portfolio' },
  { href: '#skills', icon: <RiStackLine />, label: 'Skills' },
  { href: '#education', icon: <TbCertificate />, label: 'Education' },
  { href: '#contact', icon: <BiMessageSquareDetail />, label: 'Contact' },
];

const Nav = () => {
  const [activeNav, setActiveNav] = useActiveSection(
    links.map((l) => l.href),
    '#header'
  );

  return (
    <nav className="fixed bottom-8 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full border border-cyan/15 bg-space-base/50 px-4 py-3 shadow-card backdrop-blur-xl max-sm:gap-1 max-sm:px-3">
      {links.map(({ href, icon, label }) => {
        const active = activeNav === href;
        return (
          <a
            key={href}
            href={href}
            aria-label={label}
            onClick={() => setActiveNav(href)}
            className={`relative flex rounded-full p-3 text-lg transition-colors duration-300 max-sm:p-2.5 max-sm:text-base ${
              active
                ? 'text-space-base'
                : 'text-ink-muted hover:text-cyan hover:drop-shadow-[0_0_6px_rgba(34,211,238,0.7)]'
            }`}
          >
            {active && (
              <motion.span
                layoutId="nav-pill"
                className="absolute inset-0 rounded-full bg-brand-gradient shadow-glow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{icon}</span>
          </a>
        );
      })}
    </nav>
  );
};

export default Nav;
