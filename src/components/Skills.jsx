import './Skills.css';

const TOOLS = ['n8n', 'Flowise', 'Make', 'MySQL', 'PostgreSQL', 'MongoDB', 'PowerBI'];
const LANGUAGES = ['HTML', 'CSS', 'JavaScript', 'C/C++', 'Python', 'React.JS', 'Langchain', 'Langgraph', 'CrewAI', 'Pandas'];

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills__grid">
          <div className="skills__group">
            <h3 className="skills__label">Tools</h3>
            <div className="skills__tags">
              {TOOLS.map((t, i) => (
                <span key={i} className="skills__tag">{t}</span>
              ))}
            </div>
          </div>
          <div className="skills__group">
            <h3 className="skills__label">Languages & Libraries</h3>
            <div className="skills__tags">
              {LANGUAGES.map((t, i) => (
                <span key={i} className="skills__tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
