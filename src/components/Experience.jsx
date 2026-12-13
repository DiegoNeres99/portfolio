import { FiArrowUpRight, FiAward } from "react-icons/fi";
import { courses, education, experience } from "../data/portfolioData";

export default function Experience() {
  return (
    <section className="section" id="jornada" aria-labelledby="experience-title">
      <div className="shell">
        <h2 id="experience-title">Trajetória<span className="accent">.</span></h2>
        <div className="journey-layout" data-reveal>
          <div>
            <h3 className="journey-title">Experiência profissional</h3>
            <ol className="timeline">
              {experience.map(({ period, company, role, details }) => (
                <li key={company}>
                  <p className="experience-period">{period}</p>
                  <h4>{role}</h4>
                  <p className="company">{company}</p>
                  <ul>
                    {details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="journey-title">Formação acadêmica</h3>
            <div className="education-card" id="formacao">
              <p className="school">UNOPAR · Arapongas</p>
              <ul>
                {education.map(({ title, type, period }) => (
                  <li key={title}>
                    <p className="experience-period">{type}</p>
                    <h4>{title}</h4>
                    <p>{period}</p>
                  </li>
                ))}
              </ul>
            </div>

            <h3 className="journey-title course-title">Cursos e certificados</h3>
            <ul className="course-list">
              {courses.map(({ title, url }) => (
                <li key={title}><a href={url} aria-label={`Ver certificado de ${title}`}>
                  <FiAward aria-hidden="true" /> <span>{title}</span> <FiArrowUpRight aria-hidden="true" />
                </a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
