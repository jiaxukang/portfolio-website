import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, RevealGroup } from "../common/Reveal";
import SectionTitle from "../common/SectionTitle";
import { BsGithub } from "react-icons/bs";
import { IoMdOpen } from "react-icons/io";
import { HiArrowUpRight } from "react-icons/hi2";
import g1 from "../../assets/g1.jpg";
import g2 from "../../assets/g9.jpg";
import g3 from "../../assets/g3.jpg";
import g4 from "../../assets/g4.jpg";
import g5 from "../../assets/g5.jpg";
import g6 from "../../assets/g6.jpg";
import g7 from "../../assets/g7.jpg";
import g8 from "../../assets/g8.jpg";
import g11 from "../../assets/g11.png";
import g10 from "../../assets/g10.png";
import g12 from "../../assets/g12.png";
import g13 from "../../assets/g13.png";
import g15 from "../../assets/g15.png";
import g16 from "../../assets/g16.png";

const featured = [
  {
    image: g10,
    title: "Jade — Legislation Ingestion System",
    outcome: "Backend optimisation that improved data accuracy **30x**, with Selenium + Dockerised AWS pipelines automating multi-state tracking for downstream research tools.",
    tech: ["Java", "Spring", "PostgreSQL", "Selenium", "Docker", "AWS"],
    site: "https://jade.io",
  },
  {
    image: g12,
    title: "BFSLA — Member Management Platform",
    outcome: "Full-stack member management with secure Stripe payments, **processing $30K in the first month**.",
    tech: ["Next.js", "Supabase", "Sanity CMS", "Stripe"],
    site: "https://www.bfsla.org/home",
  },
  {
    image: g15,
    title: "Delambre — Document Processing Engine",
    outcome: "Document processing engine that cut conversion time from **24h to 1h** and improved data consistency by **95%**.",
    tech: ["Java Spring Boot", "Apache POI", "Spring Batch", "PostgreSQL"],
    note: "Backend engine, no UI",
    repo: "https://github.com/jiaxukang",
  },
  {
    image: g13,
    title: "Do Job Now — Job Management System",
    outcome: "Full-stack job platform with advanced permissions and automated financial reporting, cutting manual reconciliation time by **40%**.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Docker", "Kubernetes", "Angular"],
    site: "https://www.dojobnow.com/",
  },
  {
    image: g16,
    title: "Skinet — E-commerce Platform",
    outcome: "Production-ready e-commerce system on Clean Architecture: **100% feature completion**, **60% faster** page loads, **40% fewer** DB calls and **15+ REST APIs**.",
    tech: ["C#", "ASP.NET Core", "Angular", "SQL Server", "Azure", "Redis"],
    badge: "Personal Project",
    repo: "https://github.com/jiaxukang/ECommerceWebsite",
    demo: "https://skinet-felix.azurewebsites.net/",
  },
];

const more = [
  { image: g11, title: "NDFV Benchbook — Legal Research Platform", demo: "https://dfvbenchbook.aija.org.au/" },
  { image: g2, title: "Take-out Mobile App", repo: "https://github.com/jiaxukang/Take-out-app-optimal", demo: "http://takeout.codekang.live/takeout/index.html" },
  { image: g1, title: "Soon Metaverse Website", demo: "https://soonmetaverse.com/" },
  { image: g6, title: "Defence Tower Game", repo: "https://github.com/jiaxukang/DefenceTower", demo: "https://www.youtube.com/watch?v=OLFFdOKLEz0" },
  { image: g4, title: "Tripal Android App", demo: "https://www.youtube.com/watch?v=lRNR12sU9JU" },
  { image: g5, title: "Linked Game", repo: "https://github.com/jiaxukang/LinkedGame", demo: "https://jiaxukang.github.io/LinkedGame/play.html" },
  { image: g3, title: "Library Management System", demo: "https://www.youtube.com/watch?v=UEuPcORPjZM" },
  { image: g7, title: "P2P Download Application", repo: "https://github.com/jiaxukang/P2PFileTransfer" },
  { image: g8, title: "White Board Application", repo: "https://github.com/jiaxukang/WhiteBoard" },
];

const highlight = (text) =>
  text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-semibold text-cyan">
        {part}
      </strong>
    ) : (
      part
    )
  );

const LinkButtons = ({ site, demo, repo }) => (
  <div className="mt-6 flex flex-wrap gap-3">
    {site && (
      <a href={site} target="_blank" rel="noreferrer" className="btn-neon flex items-center gap-2 px-4 py-2 text-sm">
        <HiArrowUpRight /> Live Site
      </a>
    )}
    {demo && (
      <a href={demo} target="_blank" rel="noreferrer" className="btn-neon flex items-center gap-2 px-4 py-2 text-sm">
        <IoMdOpen /> Live Demo
      </a>
    )}
    {repo && (
      <a href={repo} target="_blank" rel="noreferrer" className="btn-ghost flex items-center gap-2 px-4 py-2 text-sm">
        <BsGithub /> GitHub
      </a>
    )}
  </div>
);

const Portfolio = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <section id="portfolio" className="section-shell">
      <SectionTitle index="03" title="Portfolio" kicker="My Recent Work" />

      <div className="flex flex-col gap-20 max-lg:gap-14">
        {featured.map((project, i) => (
          <Reveal
            key={project.title}
            className={`grid grid-cols-2 items-center gap-10 max-lg:grid-cols-1 max-lg:gap-6 ${
              i % 2 ? "" : ""
            }`}
          >
            <div className={`overflow-hidden rounded-2xl border border-cyan/10 shadow-card ${i % 2 ? "lg:order-2" : ""}`}>
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="aspect-[16/10] w-full transition-transform duration-700 ease-out-expo hover:scale-105"
              />
            </div>

            <div className={i % 2 ? "lg:order-1" : ""}>
              {project.badge && (
                <span className="mb-3 inline-block rounded-full border border-violet/30 bg-violet/10 px-3 py-1 text-xs uppercase tracking-widest text-violet">
                  {project.badge}
                </span>
              )}
              <h3 className="font-display text-2xl font-semibold max-sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                {highlight(project.outcome)}
              </p>
              {project.note && (
                <p className="mt-2 text-xs italic text-ink-muted">{project.note}</p>
              )}
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-cyan/15 bg-space-raised/60 px-3 py-1 text-xs text-ink-secondary"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <LinkButtons site={project.site} demo={project.demo} repo={project.repo} />
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-20 max-lg:mt-14">
        <button
          onClick={() => setShowMore((v) => !v)}
          className="mx-auto flex items-center gap-2 rounded-full border border-cyan/25 bg-space-raised/50 px-6 py-3 text-sm text-ink-secondary backdrop-blur-md transition-all duration-300 hover:border-cyan/50 hover:text-cyan hover:shadow-glow-sm"
        >
          {showMore ? "Hide" : "More Projects"}
          <motion.span animate={{ rotate: showMore ? 180 : 0 }} transition={{ duration: 0.3 }}>
            ↓
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {showMore && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <RevealGroup className="mt-10 grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
                {more.map((project) => (
                  <Reveal key={project.title}>
                    <article className="glass-card glass-card-hover group h-full overflow-hidden">
                      <div className="overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="aspect-[4/3] w-full transition-transform duration-500 ease-out-expo group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <h4 className="font-display text-sm leading-snug">{project.title}</h4>
                        <div className="mt-3 flex gap-3 text-lg text-ink-muted">
                          {project.repo && (
                            <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`} className="transition-colors hover:text-cyan">
                              <BsGithub />
                            </a>
                          )}
                          {project.demo && (
                            <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} demo`} className="transition-colors hover:text-cyan">
                              <IoMdOpen />
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </RevealGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;
