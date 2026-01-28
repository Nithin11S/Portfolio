import './Projects.css';

const PROJECTS = [
  {
    title: 'Crime Rate Analysis',
    url: 'https://github.com/Nithin11S/Crime_rate_analysis',
    tech: ['Python', 'pandas', 'numpy', 'scikit-learn', 'matplotlib', 'seaborn'],
    bullets: [
      'Conducted comprehensive EDA and Statistical Analysis on a 12-year dataset (2001-2012) covering 9 major crime categories across all Indian states, successfully identifying and quantifying key temporal and geographic crime patterns.',
      'Developed and trained a Linear Regression model to predict future crime rates (2013-2017), achieving a strong predictive performance with an R² score of 0.79.',
      'Implemented a data visualization suite to clearly present complex findings, utilizing line plots for temporal trends and comparative bar/pie charts for state-wise and crime-type distribution.',
    ],
  },
  {
    title: 'Multi-Agent Technology Research App',
    url: 'https://github.com/Nithin11S/Multi-Agent-app',
    tech: ['Python', 'CrewAI', 'LangChain', 'OpenAI', 'Flask'],
    bullets: [
      'Developed a multi-agent AI research app using the CrewAI framework that autonomously searches the internet and YouTube for content (blogs and videos) related to specified technologies and business areas.',
      'Engineered a full-stack, asynchronous web platform featuring a Flask RESTful API backend and a responsive frontend, enabling real-time event logging and structured output delivery.',
      'Integrated and customized external search tools and configured the system for Azure OpenAI/GPT-4 compatibility, demonstrating expertise in external API integration and LLM deployment flexibility.',
    ],
  },
  {
    title: 'Agri-Robo',
    url: 'https://github.com/Nithin11S/agri-robo-tomato',
    tech: ['TensorFlow', 'Keras', 'CNN', 'PIL', 'Python', 'FastAPI', 'Raspberry Pi'],
    bullets: [
      'Developed an AI-powered tomato disease detection system using a trained TensorFlow/Keras CNN model to classify leaf images, achieving instant diagnostics.',
      'Implemented I/O control logic to manage a Raspberry Pi-deployed robot (motor control) and a servo-controlled fertilizer dispenser, demonstrating IoT readiness.',
      'Created and structured a deployable application ready for embedded systems integration (Raspberry Pi/Pi Camera) for real-world agricultural use.',
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects__grid">
          {PROJECTS.map((project, i) => (
            <article key={i} className="projects__card">
              <div className="projects__header">
                <h3 className="projects__title">{project.title}</h3>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects__link"
                  aria-label={`View ${project.title} on GitHub`}
                >
                  <svg className="projects__icon" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  View on GitHub
                </a>
              </div>
              <div className="projects__tech">
                {project.tech.map((t, j) => (
                  <span key={j} className="projects__tag">{t}</span>
                ))}
              </div>
              <ul className="projects__bullets">
                {project.bullets.map((bullet, j) => (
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
