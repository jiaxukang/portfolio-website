import { BiCheck } from 'react-icons/bi';
import { Reveal, RevealGroup } from '../common/Reveal';

const services = [
  {
    title: 'Web Development',
    items: [
      'Full-stack development with Java, C#, Python, Angular, React, Next.js and Vue.js.',
      'Backend API development with REST APIs, Spring Boot, .NET Core, and FastAPI.',
      'Database design and optimization with PostgreSQL, MSSQL, MySQL, and Redis.',
      'Cloud deployment and DevOps with AWS, Azure, Docker, and Kubernetes.',
      'System integration with third-party APIs (Stripe, Xero, payment gateways).',
      'Legacy system modernization and performance optimization.',
      'CI/CD pipeline setup with automated testing and deployment workflows.',
    ],
  },
  {
    title: 'Working Skills',
    items: [
      'Stakeholder engagement and effective communication with technical and non-technical teams.',
      'Strong problem-solving abilities with attention to detail for complex technical issues.',
      'Proven ability to work independently and collaboratively within Agile/Scrum teams.',
      'Quick learner with ability to adapt to new technologies and frameworks rapidly.',
      'Strong organizational and time-management skills to meet project deadlines effectively.',
      'Resilient and adaptable, thriving in fast-paced and dynamic work environments.',
      'Recognized for delivering high-quality work and exceeding performance expectations.',
    ],
  },
];

const Service = () => {
  return (
    <section id="service" className="section-shell">
      <div className="section-heading">
        <h5>What I Offer</h5>
        <h2 className="text-gradient">Services</h2>
      </div>

      <RevealGroup className="grid grid-cols-2 gap-8 max-lg:grid-cols-1">
        {services.map(({ title, items }) => (
          <Reveal
            key={title}
            className="glass-card glass-card-hover relative overflow-hidden p-8 pt-10 before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-brand-gradient"
          >
            <h3 className="mb-6 text-center font-display text-xl">{title}</h3>
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item} className="flex gap-3">
                  <BiCheck className="mt-1 shrink-0 text-lg text-cyan drop-shadow-[0_0_6px_rgba(34,211,238,0.6)]" />
                  <p className="text-sm text-ink-secondary">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </RevealGroup>
    </section>
  );
};

export default Service;
