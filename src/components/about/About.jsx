import ME from "../../assets/me-about.jpg";
import { Reveal, RevealGroup } from "../common/Reveal";
import { FaAward } from "react-icons/fa";
import { TbCertificate } from "react-icons/tb";
import { CiPassport1 } from "react-icons/ci";

const cards = [
  {
    icon: <FaAward />,
    title: "experience",
    lines: ["3+ Years Working Experience"],
  },
  {
    icon: <TbCertificate />,
    title: "Certification",
    lines: ["E-Commerce with .Net Core & Angular | Udemy", "Next.js 15 & React | Udemy"],
  },
  {
    icon: <TbCertificate />,
    title: "Education",
    lines: [
      "Bachelor of Computer Science | University of Arizona",
      "Master of Information Technology | UniMelb",
    ],
  },
  {
    icon: <CiPassport1 />,
    title: "485 VISA",
    lines: ["expires in July 2028"],
  },
];

const About = () => {
  return (
    <section id="about" className="section-shell">
      <div className="section-heading">
        <h5>Get To Know</h5>
        <h2 className="text-gradient">About Me</h2>
      </div>

      <RevealGroup className="grid grid-cols-[1fr_1.2fr] items-start gap-14 max-lg:grid-cols-1">
        <Reveal className="mx-auto w-full max-w-sm rounded-2xl bg-brand-gradient p-[2px] shadow-neon">
          <div className="overflow-hidden rounded-2xl">
            <img
              src={ME}
              alt="Felix Ken"
              loading="lazy"
              className="transition-transform duration-500 ease-out-expo hover:scale-105"
            />
          </div>
        </Reveal>

        <div>
          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            {cards.map(({ icon, title, lines }) => (
              <Reveal key={title}>
                <article className="glass-card glass-card-hover h-full p-5 text-center">
                  <span className="text-2xl text-cyan drop-shadow-[0_0_8px_rgba(34,211,238,0.6)]">
                    {icon}
                  </span>
                  <h5 className="mt-2 font-display text-base">{title}</h5>
                  {lines.map((line) => (
                    <small key={line} className="block text-xs leading-relaxed text-ink-muted">
                      {line}
                    </small>
                  ))}
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-6 text-ink-secondary">
            Highly motivated Full-Stack Software Engineer with 3+ years'
            experience delivering scalable applications, specialising in backend
            development, REST APIs and system integration. Skilled at
            modernising legacy platforms and building solutions that improve
            data accuracy, reduce processing times and automate workflows.
            Strong foundation in object-oriented programming, SQL, data
            processing and recognised for adaptability, strong troubleshooting
            and problem-solving skills and the ability to quickly learn new
            technologies. Currently seeking full-stack developer roles to apply
            expertise in <strong className="text-cyan">Java, C#, Python, Next.js</strong> and further
            develop technical skills.
          </p>

          <a href="#contact" className="btn-neon mt-6">
            Let's Talk
          </a>
        </div>
      </RevealGroup>
    </section>
  );
};

export default About;
