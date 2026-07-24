import { BsPatchCheckFill } from "react-icons/bs";
import { Reveal, RevealGroup } from "../common/Reveal";

const groups = [
  {
    title: "Frontend Development",
    skills: [
      { name: "HTML/CSS", level: "Intermediate" },
      { name: "JavaScript/TypeScript", level: "Advanced" },
      { name: "React", level: "Intermediate" },
      { name: "Next.js", level: "Advanced" },
      { name: "Angular", level: "Intermediate" },
      { name: "Vue.js", level: "Experienced" },
      { name: "Tailwind CSS/Sass", level: "Intermediate" },
    ],
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Java/Spring Boot", level: "Advanced" },
      { name: "C# / .NET Core", level: "Advanced" },
      { name: "Python/FastAPI", level: "Advanced" },
      { name: "REST APIs", level: "Advanced" },
      { name: "PostgreSQL/MSSQL", level: "Advanced" },
      { name: "MySQL/Redis", level: "Intermediate" },
      { name: "Entity Framework", level: "Intermediate" },
      { name: "Hibernate JPA", level: "Intermediate" },
      { name: "AWS/Azure", level: "Intermediate" },
      { name: "Docker/Kubernetes", level: "Advanced" },
      { name: "CI/CD/Git", level: "Advanced" },
      { name: "Agile/Scrum", level: "Advanced" },
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-shell">
      <div className="section-heading">
        <h5>What Skills I Have</h5>
        <h2 className="text-gradient">Experience</h2>
      </div>

      <RevealGroup className="grid grid-cols-2 gap-8 max-lg:grid-cols-1">
        {groups.map(({ title, skills }) => (
          <Reveal key={title} className="glass-card p-8">
            <h3 className="mb-6 text-center font-display text-xl text-violet">
              {title}
            </h3>
            <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
              {skills.map(({ name, level }) => (
                <article
                  key={name}
                  className="flex gap-3 rounded-xl border border-cyan/10 bg-space-overlay/50 p-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan/40 hover:shadow-glow-sm"
                >
                  <BsPatchCheckFill className="mt-1 shrink-0 text-cyan drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]" />
                  <div>
                    <h4 className="text-sm font-medium">{name}</h4>
                    <small className="text-xs text-ink-muted">{level}</small>
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
};

export default Experience;
