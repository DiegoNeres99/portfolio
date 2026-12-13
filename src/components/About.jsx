import { FiBookOpen, FiCode, FiDatabase, FiGlobe, FiLayers, FiServer, FiShield, FiTool } from "react-icons/fi";
import TechnologyLogo from "./TechnologyLogo";

const skillGroups = [
  {
    title: "Frontend e mobile",
    Icon: FiLayers,
    skills: ["React", "Next.js", "React Native", "JavaScript", "TypeScript", "HTML5", "CSS"],
  },
  {
    title: "Backend e integrações",
    Icon: FiCode,
    skills: ["Node.js", "NestJS", "PHP", "Laravel", "APIs REST", "Asaas", "Webhooks"],
  },
  {
    title: "Bancos de dados",
    Icon: FiDatabase,
    skills: ["PostgreSQL", "MySQL", "Redis", "Supabase", "Prisma", "Neon", "SQL"],
  },
  {
    title: "DevOps",
    Icon: FiServer,
    skills: ["Docker", "Kubernetes", "Git", "GitHub", "GitHub Actions", "CI/CD"],
  },
  {
    title: "Segurança e testes",
    Icon: FiShield,
    skills: ["JWT", "Postman", "Controle de acesso", "Proteção de APIs", "Testes de API"],
  },
  {
    title: "IA aplicada ao desenvolvimento",
    Icon: FiTool,
    skills: ["ChatGPT", "Claude", "Codex", "Engenharia de prompts", "Automação"],
  },
];

export default function About() {
  return (
    <section id="sobre" className="section about-section" aria-labelledby="about-title">
      <div className="shell">
        <div className="about-grid" data-reveal>
          <div>
            <h2 id="about-title">Sobre mim<span className="accent">.</span></h2>
            <p className="about-intro">Atuo no desenvolvimento e na operação de sistemas SaaS em produção.</p>
            <p>Na Applicativa Technologies, desenvolvo APIs, aplicações web e mobile e fluxos de pagamentos e assinaturas. Também trabalho com automação de deploy, monitoramento e análise de logs.</p>
            <p>Sou graduado em Análise e Desenvolvimento de Sistemas e curso pós-graduações em Engenharia DevOps e Segurança e Proteção de Dados na Nuvem.</p>
          </div>
          <dl className="about-facts">
            <div>
              <FiGlobe aria-hidden="true" />
              <dt>Disponibilidade</dt>
              <dd>Trabalho remoto, oportunidades internacionais e disponibilidade para mudança de país.</dd>
            </div>
            <div>
              <FiBookOpen aria-hidden="true" />
              <dt>Idiomas</dt>
              <dd>Português nativo, inglês básico com leitura técnica e espanhol básico.</dd>
            </div>
          </dl>
        </div>
        <div id="skills" className="skills">
          <h3 id="servicos" data-reveal>Tecnologias e práticas</h3>
          <div className="skill-grid">
            {skillGroups.map(({ title, Icon, skills }) => (
              <article className="skill-card" key={title} data-reveal>
                <h4><Icon aria-hidden="true" />{title}</h4>
                <ul className="tags skill-tags">
                  {skills.map((name) => <li key={name}><TechnologyLogo name={name} />{name}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
