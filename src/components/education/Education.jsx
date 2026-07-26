import SectionTitle from "../common/SectionTitle";
import { Reveal, RevealGroup } from "../common/Reveal";

const education = [
  { name: "Master of Information Technology", org: "University of Melbourne", year: "2022" },
  { name: "Bachelor of Computer Science", org: "University of Arizona", year: "2020" },
];

const certification = [
  { name: "SnowPro Core Certification", org: "Snowflake", year: "2026" },
  { name: "Next.js 15 & React: The Complete Guide", org: "Udemy", year: "2025" },
  { name: "Build an E-Commerce App with .NET Core & Angular", org: "Udemy", year: "2025" },
];

const Column = ({ heading, items }) => (
  <div>
    <h3 className="mb-5 font-display text-lg text-violet">{heading}</h3>
    <ul>
      {items.map(({ name, org, year }, i) => (
        <Reveal
          key={name}
          as="li"
          className={`flex items-baseline justify-between gap-4 py-4 ${
            i > 0 ? "border-t border-cyan/10" : ""
          }`}
        >
          <div>
            <p className="text-sm font-medium text-ink-primary">{name}</p>
            <p className="text-xs text-ink-muted">{org}</p>
          </div>
          <span className="shrink-0 font-display text-sm text-cyan">{year}</span>
        </Reveal>
      ))}
    </ul>
  </div>
);

const Education = () => {
  return (
    <section id="education" className="section-shell">
      <SectionTitle index="05" title="Education & Certification" kicker="Credentials" />

      <RevealGroup className="grid grid-cols-2 gap-14 max-sm:grid-cols-1 max-sm:gap-10">
        <Column heading="Education" items={education} />
        <Column heading="Certification" items={certification} />
      </RevealGroup>
    </section>
  );
};

export default Education;
