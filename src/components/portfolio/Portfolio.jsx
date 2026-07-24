import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, RevealGroup } from "../common/Reveal";
import { AiOutlineClose } from "react-icons/ai";
import { BsGithub } from "react-icons/bs";
import { IoMdOpen } from "react-icons/io";
import g1 from "../../assets/g1.jpg";
import g2 from "../../assets/g9.jpg";
import g3 from "../../assets/g3.jpg";
import g4 from "../../assets/g4.jpg";
import g5 from "../../assets/g5.jpg";
import g6 from "../../assets/g6.jpg";
import g7 from "../../assets/g7.jpg";
import g8 from "../../assets/g8.jpg";
import g10 from "../../assets/g10.png";
import g11 from "../../assets/g11.png";
import g12 from "../../assets/g12.png";
import g13 from "../../assets/g13.png";
import g15 from "../../assets/g15.png";
import g16 from "../../assets/g16.png";
const portfolioData = [
  {
    id: 9,
    image: g10,
    title: "Jade.io - Legislation Ingestion System",
    website: "https://jade.io",
    demo: "https://jade.io",
    description:
      "Backend optimisation with Java, Spring, PostgreSQL. Automated multi-state tracking with Selenium and Docker.",
  },
  {
    id: 10,
    image: g11,
    title: "NDFV Benchbook - Legal Research Platform",
    website: "https://dfvbenchbook.aija.org.au/",
    demo: "https://dfvbenchbook.aija.org.au/",
    description:
      "Full-stack development with Next.js and advanced content management.",
  },
  {
    id: 11,
    image: g12,
    title: "BFSLA - Member Management Platform",
    website: "https://dfvbenchbook.aija.org.au/",
    demo: "https://dfvbenchbook.aija.org.au/",
    description:
      "Full-stack with Next.js, Supabase, Sanity CMS, and Stripe payment integration. Processed $30K in first month.",
  },
  {
    id: 12,
    image: g15,
    title: "Delambre - Digital Legal Document Processing Engine",
    website: "https://github.com/jiaxukang",
    demo: "https://github.com/jiaxukang",
    jug: false,
    demos: true,
    description:
      "Java Spring Boot document processing with Apache POI. Cut conversion time from 24h to 1h. (Backend Engine, no UI)",
  },
  {
    id: 13,
    image: g13,
    title: "Do Job Now - Job Management System",
    website: "https://www.dojobnow.com/",
    demo: "https://www.dojobnow.com/",
    jug: true,
    demos: true,
    description:
      "Python FastAPI, PostgreSQL, Vue.js. Integrations with Stripe, Xero, ClickSend, and AWS.",
  },
  {
    id: 14,
    image: g16,
    title: "Skinet - E-commerce Platform",
    jug: true,
    website: "https://github.com/jiaxukang/ECommerceWebsite",
    demo: "https://skinet-felix.azurewebsites.net/",
    description:
      "C# ASP.NET Core, Angular, MSSQL, Redis. Clean Architecture with 60% faster page loads.",
  },
  {
    id: 1,
    image: g2,
    title: "Take out mobile app (Mobile size)",
    website: "https://github.com/jiaxukang/Take-out-app-optimal",
    demo: "http://takeout.codekang.live/takeout/index.html",
    jug: true,
  },
  {
    id: 2,
    image: g1,
    title: "Soon Metaverse website",
    website: "",
    demo: "https://soonmetaverse.com/",
  },
  {
    id: 6,
    image: g6,
    title: "Defence Tower Game",
    website: "https://github.com/jiaxukang/DefenceTower",
    demo: "https://www.youtube.com/watch?v=OLFFdOKLEz0",
    jug: true,
  },
  {
    id: 4,
    image: g4,
    title: "Tripal Andriod App",
    website: "",
    demo: "https://www.youtube.com/watch?v=lRNR12sU9JU",
  },
  {
    id: 5,
    image: g5,
    title: "Linked Game",
    website: "https://github.com/jiaxukang/LinkedGame",
    demo: "https://jiaxukang.github.io/LinkedGame/play.html",
    jug: true,
  },
  {
    id: 3,
    image: g3,
    title: "Library Management System",
    website: "https://github.com",
    demo: "https://www.youtube.com/watch?v=UEuPcORPjZM",
  },
  {
    id: 7,
    image: g7,
    title: "P2P Dowlnoad Application",
    website: "https://github.com/jiaxukang/P2PFileTransfer",
    demo: "https://github.com",
    jug: true,
    demos: true,
  },
  {
    id: 8,
    image: g8,
    title: "White Board Application",
    website: "https://github.com/jiaxukang/WhiteBoard",
    demo: "https://github.com",
    jug: true,
    demos: true,
  },
];
const Portfolio = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const openDialog = (project) => {
    setSelectedProject(project);
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    setTimeout(() => setSelectedProject(null), 300);
  };

  return (
    <section id="portfolio" className="section-shell">
      <div className="section-heading">
        <h5>My Recent Work</h5>
        <h2 className="text-gradient">Portfolio</h2>
      </div>

      <RevealGroup className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-sm:grid-cols-1">
        {portfolioData.map((project) => {
          const { id, image, title, website, demo, jug, demos, description } =
            project;
          return (
            <Reveal key={id}>
            <article
              className="glass-card glass-card-hover group h-full p-4"
              onClick={() => description && openDialog(project)}
              style={{ cursor: description ? "pointer" : "default" }}
            >
              <div className="overflow-hidden rounded-xl">
                <img
                  src={image}
                  alt={title}
                  loading="lazy"
                  className="aspect-[4/3] transition-transform duration-500 ease-out-expo group-hover:scale-105"
                />
              </div>
              <h3 className="mt-4 font-display text-base leading-snug">{title}</h3>
              <div className="mt-4 flex gap-3">
                {jug ? (
                  <a
                    href={website}
                    className="btn-ghost flex items-center gap-2 px-4 py-2 text-sm"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <BsGithub /> Github
                  </a>
                ) : (
                  ""
                )}
                {!demos ? (
                  <a
                    href={demo}
                    className="btn-neon flex items-center gap-2 px-4 py-2 text-sm"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <IoMdOpen /> Live Demo
                  </a>
                ) : (
                  ""
                )}
              </div>
            </article>
            </Reveal>
          );
        })}
      </RevealGroup>

      {/* Dialog/Modal */}
      <AnimatePresence>
      {dialogOpen && selectedProject && (
        <motion.div
          className="fixed inset-0 z-30 flex items-center justify-center bg-space-base/80 p-4 backdrop-blur-sm"
          onClick={closeDialog}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="glass-card relative w-full max-w-2xl overflow-hidden shadow-neon"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3 }}
          >
            <button
              className="absolute right-4 top-4 z-10 rounded-full border border-cyan/30 bg-space-base/70 p-2 text-ink-primary transition-all duration-300 hover:text-cyan hover:shadow-glow-sm"
              onClick={closeDialog}
              aria-label="Close"
            >
              <AiOutlineClose />
            </button>

            <div className="max-h-[50vh] overflow-hidden">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>

            <div className="p-6">
              <h2 className="font-display text-2xl text-gradient">{selectedProject.title}</h2>
              <p className="mt-3 text-sm text-ink-secondary">
                {selectedProject.description}
              </p>

              <div className="mt-6 flex gap-3">
                {selectedProject.jug && (
                  <a
                    href={selectedProject.website}
                    className="btn-ghost flex items-center gap-2"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <BsGithub /> View on Github
                  </a>
                )}
                {!selectedProject.demos && (
                  <a
                    href={selectedProject.demo}
                    className="btn-neon flex items-center gap-2"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <IoMdOpen /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
