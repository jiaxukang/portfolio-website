import ME from "../../assets/me-about.jpg";
import { Reveal, RevealGroup } from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import CountUp from "../common/CountUp";

const stats = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 2, label: "Fast Promotions" },
  { value: 14, label: "Projects Delivered" },
  { prefix: "Top ", value: 10, suffix: "%", label: "Performance 2023" },
];

const About = () => {
  return (
    <section id="about" className="section-shell">
      <SectionTitle index="01" title="About Me" kicker="Get To Know" />

      <RevealGroup className="grid grid-cols-[0.8fr_1.2fr] items-center gap-14 max-lg:grid-cols-1">
        <Reveal className="mx-auto w-full max-w-xs rounded-2xl bg-brand-gradient p-[2px] shadow-neon">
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
          <p className="text-ink-secondary">
            Full Stack Developer and Data Engineer with{" "}
            <strong className="text-cyan">3+ years</strong> of professional
            experience delivering scalable, cloud-based software and data
            solutions. Strong background in modern backend development using{" "}
            <strong className="text-cyan">.NET and Python</strong>, with hands-on
            exposure to APIs, data integration pipelines, and analytics
            platforms. Experienced working across application builds, data
            pipelines, and cloud-native environments, with a strong focus on
            maintainability, performance, and long-term scalability.
            Collaborative and client-focused, with a passion for using data to
            demonstrate real business value and improve decision-making.
          </p>

          <a href="#contact" className="btn-neon mt-8">
            Let's Talk
          </a>
        </div>
      </RevealGroup>

      <RevealGroup className="mt-16 grid grid-cols-4 gap-px overflow-hidden rounded-2xl border border-cyan/10 bg-cyan/10 max-sm:grid-cols-2">
        {stats.map(({ prefix, value, suffix, label }) => (
          <Reveal
            key={label}
            className="bg-space-base/80 px-4 py-8 text-center backdrop-blur-sm"
          >
            <p className="font-display text-4xl font-semibold text-gradient max-sm:text-3xl">
              {prefix}
              <CountUp to={value} />
              {suffix}
            </p>
            <p className="mt-2 text-xs uppercase tracking-widest text-ink-muted">
              {label}
            </p>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
};

export default About;
