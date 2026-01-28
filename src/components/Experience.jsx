import './Experience.css';

const EXPERIENCE = [
  {
    role: 'GenAI Intern',
    company: 'Trigent Software Inc',
    period: 'Aug 2025 – Jan 2026',
    type: 'On-site',
    bullets: [
      'Developed a multi-agent LLM application (CrewAI) for comprehensive content aggregation, autonomously compiling and synthesizing related blogs, videos, and tutorials based on user-defined search topics, significantly reducing research time.',
      'Created a Retrieval-Augmented Generation (RAG) application to proactively detect project compliance mismatches. The system compares new project drafts against a vector database of pre-uploaded regulatory and compliance policies, ensuring early risk mitigation.',
      'Created an intelligent medical assistant for patient support, leveraging LLMs to digest and simplify complex medical data. The system processes text-based reports and diagnostic images (using Tesseract OCR) to generate clear summaries and explain treatment courses, enhancing patient understanding and autonomy.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <div className="experience__list">
          {EXPERIENCE.map((job, i) => (
            <article key={i} className="experience__card">
              <div className="experience__header">
                <div>
                  <h3 className="experience__role">{job.role}</h3>
                  <p className="experience__company">{job.company}</p>
                </div>
                <div className="experience__meta">
                  <span className="experience__period">{job.period}</span>
                  <span className="experience__type">{job.type}</span>
                </div>
              </div>
              <ul className="experience__bullets">
                {job.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
