import './Certifications.css';

const PDF_URL = '/certificates.pdf';

const CERTIFICATES = [
  'Completed internal internship from Fundamentals of Data Analytics and Blockchain',
  'Completed internship on Generative AI from Pantech e Learning',
  'Won gold medal in inter-branch volleyball tournament',
  'Achieved 2nd place in Mock IPL at Inter-Collegiate Techno-cultural Fest',
  'Actively participated in Prodathon held on 17th Dec 2022 at BNMIT',
];

export default function Certifications() {
  return (
    <section id="certifications" className="section certifications">
      <div className="container">
        <h2 className="section-title">Certifications</h2>
        <p className="certifications__intro">
          Certifications and credentials I&apos;ve earned. Download the full PDF below.
        </p>
        <ul className="certifications__list">
          {CERTIFICATES.map((cert, i) => (
            <li key={i} className="certifications__item">
              <span className="certifications__item-title">{cert}</span>
            </li>
          ))}
        </ul>
        <p className="certifications__download">
          <a href={PDF_URL} target="_blank" rel="noopener noreferrer" className="certifications__link">
            Download all certificates (PDF)
          </a>
        </p>
      </div>
    </section>
  );
}
