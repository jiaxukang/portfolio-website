import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import SectionTitle from '../common/SectionTitle';
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/motion';

const roles = [
  {
    title: 'Senior Software Engineer & Data Engineer',
    company: 'Websilk (DPTR)',
    location: 'Melbourne, VIC',
    period: 'Feb 2026 – Present',
    current: true,
    points: [
      'Deliver and maintain enterprise CMS and web platform solutions using **Sitefinity, .NET Framework/.NET Core** across multiple client projects.',
      'Own the full delivery lifecycle: production troubleshooting, technical documentation, code reviews and deployment pipelines via **Azure DevOps**.',
      'Expanding data engineering capability through **Snowflake**, ETL workflows and cloud-native data platform technologies.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Open Law',
    location: 'Sydney, NSW (Remote)',
    period: 'Nov 2023 – Nov 2025',
    points: [
      '**Promoted to Lead Contributor within one month**; shortened release cycles by **~15%** and improved cross-team collaboration.',
      'Designed enterprise-grade backend services and RESTful APIs following clean architecture, enabling cross-stack adoption across **Java and .NET**.',
      'Enhanced reliability of a **20-year legacy Java platform** via JaCoCo coverage, automated testing and CI/CD pipelines.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'ItemTube',
    location: 'Melbourne, VIC',
    period: 'Dec 2022 – Nov 2023',
    points: [
      '**Promoted to Main Developer within 6 months**, recognised with an outstanding performance evaluation (**Top 10%, 2023**).',
      'Led backend development with **Python, FastAPI and PostgreSQL** supporting **~6,000 active users**.',
      'Collaborated with product managers and frontend developers to ship features and integrations, enabling **~30% faster release cycles**.',
    ],
  },
];

const highlight = (text) =>
  text.split('**').map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-cyan">
        {part}
      </strong>
    ) : (
      part
    )
  );

const WorkExperience = () => {
  const trackRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.85', 'end 0.55'],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 30 });

  return (
    <section id="work" className="section-shell">
      <SectionTitle index="02" title="Work Experience" kicker="Where I've Built" />

      <div ref={trackRef} className="relative pl-12 max-sm:pl-8">
        <span
          className="absolute bottom-0 left-[7px] top-2 w-px bg-ink-primary/8 max-sm:left-[3px]"
          aria-hidden="true"
        />
        <motion.span
          className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-cyan via-violet to-transparent shadow-glow-sm max-sm:left-[3px]"
          style={reduceMotion ? undefined : { scaleY }}
          aria-hidden="true"
        />

        <motion.ol
          className="flex flex-col gap-16 max-sm:gap-12"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {roles.map(({ title, company, location, period, current, points }) => (
            <motion.li key={company} variants={fadeUp} className="relative">
              <span
                className={`absolute -left-12 top-2 h-[15px] w-[15px] rounded-full border max-sm:-left-8 max-sm:h-[7px] max-sm:w-[7px] ${
                  current
                    ? 'border-cyan bg-cyan shadow-glow-cyan'
                    : 'border-violet/60 bg-space-raised shadow-glow-sm'
                }`}
                aria-hidden="true"
              />
              {current && (
                <span
                  className="absolute -left-12 top-2 h-[15px] w-[15px] animate-ping rounded-full bg-cyan/40 motion-reduce:animate-none max-sm:-left-8 max-sm:h-[7px] max-sm:w-[7px]"
                  aria-hidden="true"
                />
              )}

              <div className="flex items-baseline justify-between gap-6 max-lg:flex-col max-lg:gap-1">
                <h3 className="font-display text-xl font-semibold max-sm:text-lg">
                  {title}
                </h3>
                <span className="shrink-0 font-display text-sm tracking-wide text-ink-muted">
                  {period}
                </span>
              </div>

              <p className="mt-1 text-sm text-ink-secondary">
                <span className="font-medium text-violet">{company}</span>
                <span className="mx-2 text-ink-muted">·</span>
                {location}
                {current && (
                  <span className="ml-3 inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 text-xs text-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan shadow-glow-sm" />
                    Present
                  </span>
                )}
              </p>

              <ul className="mt-5 flex flex-col gap-3">
                {points.map((point) => (
                  <li
                    key={point}
                    className="relative pl-5 text-sm leading-relaxed text-ink-secondary before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-cyan/50"
                  >
                    {highlight(point)}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
};

export default WorkExperience;
