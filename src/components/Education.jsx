import './Education.css';

const EDUCATION = [
  {
    name: 'BNM Institute of Technology',
    period: '2022 – 2026',
    degree: 'BE Computer Science Engineering',
    grade: '8.43/10 CGPA',
    coursework: 'Generative AI, Data Analytics, Machine Learning',
  },
  {
    name: 'Sri Chaitanya PU College',
    period: '2020 – 2022',
    degree: 'Science – PCMB',
    grade: '73%',
    coursework: null,
  },
];

export default function Education() {
  return (
    <section id="education" className="section education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <div className="education__grid">
          {EDUCATION.map((edu, i) => (
            <article key={i} className="education__card">
              <div className="education__header">
                <h3 className="education__name">{edu.name}</h3>
                <span className="education__period">{edu.period}</span>
              </div>
              <p className="education__degree">{edu.degree}</p>
              <p className="education__grade">{edu.grade}</p>
              {edu.coursework && (
                <p className="education__coursework">
                  <strong>Relevant coursework:</strong> {edu.coursework}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
