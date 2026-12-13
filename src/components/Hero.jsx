import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiArrowDown, FiArrowDownRight, FiArrowUpRight, FiCreditCard, FiLayers, FiMail, FiMapPin, FiServer, FiSlash } from "react-icons/fi";
import { experience, profile } from "../data/portfolioData";
import TechnologyLogo from "./TechnologyLogo";

const stack = ["React", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Docker"];

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="availability"><span aria-hidden="true" /> Aberto a oportunidades</p>
          <h1 id="hero-title">Diego Neres <span>Miotta<span className="name-dot">.</span></span></h1>
          <p className="hero-role">Desenvolvedor Full Stack <span>·</span> DevOps</p>
          <p className="hero-description">
            Desenvolvo aplicações web e mobile, APIs e plataformas SaaS.
            Trabalho com integrações de pagamento, automação de deploy e sistemas em produção.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projetos">
              Ver projetos <FiArrowDownRight aria-hidden="true" />
            </a>
            <button
              className="button button-outline resume-disabled"
              type="button"
              disabled
              aria-label="Download do currículo indisponível"
              title="Currículo indisponível"
            >
              <FiSlash aria-hidden="true" /> Baixar currículo
            </button>
          </div>

          <div className="hero-meta">
            <ul className="hero-social" aria-label="Redes e contato">
              <li><a href={profile.linkedin}><FaLinkedinIn aria-hidden="true" /> LinkedIn</a></li>
              <li><a href={profile.github}><FaGithub aria-hidden="true" /> GitHub</a></li>
              <li><a href={`mailto:${profile.email}`}><FiMail aria-hidden="true" /> E-mail</a></li>
            </ul>
            <p><FiMapPin aria-hidden="true" /> Arapongas, PR</p>
          </div>
        </div>

        <div className="hero-profile">
          <div className="profile-heading">
            <span className="profile-initials" aria-hidden="true">DNM</span>
            <div>
              <p>Atuação atual</p>
              <h2>{experience[0].company}</h2>
            </div>
          </div>
          <dl className="hero-credentials">
            <div>
              <FiLayers aria-hidden="true" />
              <dt>Desenvolvimento Full Stack</dt>
              <dd>Aplicações web e mobile com APIs REST</dd>
            </div>
            <div>
              <FiCreditCard aria-hidden="true" />
              <dt>Integrações de pagamento</dt>
              <dd>Assinaturas, cobrança e webhooks com Asaas</dd>
            </div>
            <div>
              <FiServer aria-hidden="true" />
              <dt>Entrega e operação</dt>
              <dd>CI/CD, monitoramento e análise de logs</dd>
            </div>
          </dl>
          <div className="profile-footer">
            <p><strong>3+ anos</strong> de experiência</p>
            <a className="text-link" href="#jornada">Ver trajetória <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="stack-band">
        <div className="shell stack-row">
          <a href="#skills" className="stack-label">Stack principal <FiArrowDownRight aria-hidden="true" /></a>
          <ul aria-label="Principais tecnologias">
            {stack.map((name) => (
              <li key={name}><TechnologyLogo name={name} />{name}</li>
            ))}
          </ul>
          <a href="#projetos" className="icon-button hero-next" aria-label="Ir para projetos">
            <FiArrowDown aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
