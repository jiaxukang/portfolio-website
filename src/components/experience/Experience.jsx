import { motion } from "framer-motion";
import SectionTitle from "../common/SectionTitle";
import { viewportOnce } from "../../lib/motion";

const groups = [
  {
    title: "Backend",
    skills: ["C# (.NET Core)", "Java (Spring Boot)", "Python (FastAPI, Django)", "Node.js", "REST APIs", "Hibernate JPA", "EF Core"],
  },
  {
    title: "Frontend",
    skills: ["Angular", "React", "Next.js", "JavaScript/TypeScript", "Tailwind CSS", "Sass", "HTML/CSS"],
  },
  {
    title: "Architecture & Design",
    skills: ["Clean Architecture", "Microservices", "Event-driven (Kafka)", "Rate Limiting", "Idempotency", "Automation Test"],
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "SQL Server", "MySQL", "Redis", "SQL/NoSQL", "Data Modelling", "SQL Optimisation", "Stored Procedures"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure", "AWS (EC2, S3, RDS)", "Docker", "Kubernetes", "Jenkins", "Nginx", "CI/CD", "Git/GitHub", "ELK Stack", "Linux"],
  },
  {
    title: "Testing & Integration",
    skills: ["JUnit", "Playwright", "Mockito", "Selenium", "Pytest", "Integration Testing", "Swagger/OpenAPI", "Stripe"],
  },
  {
    title: "Ways of Working",
    skills: ["Agile/Scrum", "Jira", "End-to-End Ownership", "Cross-functional Collaboration", "Clear Communication", "Problem Solving"],
  },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.025 } },
};

const chip = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } },
};

const Experience = () => {
  return (
    <section id="skills" className="section-shell">
      <SectionTitle index="04" title="Skills" kicker="What I Work With" />

      <div className="flex flex-col">
        {groups.map(({ title, skills }, i) => (
          <motion.div
            key={title}
            className={`grid grid-cols-[200px_1fr] gap-8 py-7 max-lg:grid-cols-1 max-lg:gap-3 ${
              i > 0 ? "border-t border-cyan/10" : ""
            }`}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={container}
          >
            <h3 className="shrink-0 font-display text-lg text-violet max-lg:text-base">
              {title}
            </h3>
            <ul className="flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <motion.li
                  key={skill}
                  variants={chip}
                  className="cursor-default rounded-full border border-cyan/15 bg-space-raised/50 px-3.5 py-1.5 text-sm text-ink-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/45 hover:text-ink-primary hover:shadow-glow-sm"
                >
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
