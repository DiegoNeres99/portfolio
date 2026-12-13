import { useState } from "react";
import { FiArrowUpRight, FiGlobe, FiMaximize2 } from "react-icons/fi";
import { SiDocker } from "react-icons/si";
import { projects, websites } from "../data/portfolioData";
import fishrank from "../assets/fishrank-captura.webp";
import pilates from "../assets/pilates-captura.webp";
import listapro from "../assets/listapro-captura.webp";
import TechnologyLogo from "./TechnologyLogo";

const screenshots = {
  fishrank: { src: fishrank, height: 730, alt: "Página inicial do FishRank" },
  pilates: { src: pilates, height: 730, alt: "Tela de acesso do Pilates Gestão" },
  listapro: { src: listapro, height: 500, alt: "Apresentação e tela de acesso do ListaPro" },
};

const filters = ["Todos", "Sistemas", "Sites", "Publicações"];

function ProjectCover({ project }) {
  const screenshot = screenshots[project.id];

  if (screenshot) {
    const { src, height, alt } = screenshot;
    return (
      <a className={`project-cover project-preview project-cover-${project.id}`} href={src} target="_blank" rel="noreferrer" aria-label={`Ampliar captura: ${alt}`}>
        <span className="preview-window">
          <span className="preview-bar" aria-hidden="true"><span /><span /><span /></span>
          <img src={src} width="1200" height={height} alt={alt} loading="lazy" decoding="async" />
        </span>
        <span className="preview-expand" aria-hidden="true"><FiMaximize2 /></span>
      </a>
    );
  }

  if (project.id !== "docker") return null;

  return (
    <div className="project-cover project-cover-docker" aria-hidden="true">
      <div className="book-cover">
        <div>
          <strong>Docker</strong>
          <span>do Zero ao Deploy</span>
        </div>
        <SiDocker />
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <ProjectCover project={project} />
      <div className="project-content">
        <p className="project-kind">{project.kind}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tags" aria-label="Tecnologias">
          {project.technologies.map((technology) => <li key={technology}><TechnologyLogo name={technology} />{technology}</li>)}
        </ul>
        {project.url && (
          <a className="text-link project-link" href={project.url}>
            {project.linkLabel}<FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function Websites() {
  return (
    <div className="websites">
      <h3>Sites profissionais</h3>
      <ul className="website-list">
        {websites.map(({ name, url }) => (
          <li key={name}>
            {url ? (
              <a href={url}>
                <FiGlobe aria-hidden="true" /> <span>{name}</span> <FiArrowUpRight aria-hidden="true" />
              </a>
            ) : (
              <div><FiGlobe aria-hidden="true" /> <span>{name}</span></div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("Todos");
  const visibleProjects = filter === "Todos" ? projects : projects.filter(({ category }) => category === filter);
  const showWebsites = filter === "Todos" || filter === "Sites";
  const resultCount = visibleProjects.length + (showWebsites ? websites.length : 0);

  return (
    <section className="section projects-section" id="projetos" aria-labelledby="projects-title">
      <div className="shell">
        <div className="projects-heading" data-reveal>
          <div>
            <h2 id="projects-title">Projetos selecionados<span className="accent">.</span></h2>
            <p>Sistemas, sites profissionais e conteúdo técnico.</p>
          </div>
          <div className="project-filters" role="group" aria-label="Filtrar projetos">
            {filters.map((label) => (
              <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}>
                {label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">
          {resultCount === 1 ? "1 projeto exibido" : `${resultCount} projetos exibidos`}
        </p>
        <div>
          {visibleProjects.length > 0 && (
            <div className="project-grid">
              {visibleProjects.map((project) => <ProjectCard project={project} key={project.id} />)}
            </div>
          )}
          {showWebsites && <Websites />}
        </div>
      </div>
    </section>
  );
}
