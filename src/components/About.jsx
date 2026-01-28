import './About.css';

const GITHUB_URL = 'https://github.com/Nithin11S';
const LINKEDIN_URL = 'https://www.linkedin.com/in/nithin-s-323a86332/';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About</h2>
        <div className="about__card">
          <p className="about__text">
            I'm a BE Computer Science student at BNM Institute of Technology (2022–2026) 
            with a focus on Generative AI, Data Analytics, and Machine Learning. Currently 
            interning as a GenAI Intern at Trigent Software Inc, where I build multi-agent 
            LLM applications, RAG systems, and intelligent assistants.
          </p>
          <p className="about__text">
            I enjoy turning complex problems into clean, deployable solutions—from 
            crime-rate prediction and AI research tools to agricultural disease detection 
            on embedded systems.
          </p>
          <div className="about__links">
            <a href="mailto:nithins221@gmail.com" className="about__link">
              nithins221@gmail.com
            </a>
            <span className="about__sep">·</span>
            <a href="tel:+917892637793" className="about__link">
              +91 7892637793
            </a>
            <span className="about__sep">·</span>
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="about__link">
              GitHub
            </a>
            <span className="about__sep">·</span>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="about__link">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
