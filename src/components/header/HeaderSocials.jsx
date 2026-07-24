import { BsLinkedin } from 'react-icons/bs';
import { FaGithub } from 'react-icons/fa';

const HeaderSocials = () => {
  return (
    <div className="absolute bottom-12 left-0 flex flex-col items-center gap-3 after:h-8 after:w-px after:bg-cyan/70 max-sm:hidden">
      <a
        href="https://www.linkedin.com/in/felix-ken/"
        target="_blank"
        rel="noreferrer"
        aria-label="LinkedIn"
        className="text-lg text-cyan transition-all duration-300 hover:text-violet hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      >
        <BsLinkedin />
      </a>
      <a
        href="https://github.com/jiaxukang"
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub"
        className="text-lg text-cyan transition-all duration-300 hover:text-violet hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]"
      >
        <FaGithub />
      </a>
    </div>
  );
};

export default HeaderSocials;
