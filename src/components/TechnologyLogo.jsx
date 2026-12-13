import {
  SiClaude, SiCss, SiDocker, SiGit, SiGithub, SiGithubactions, SiHtml5, SiJavascript,
  SiJsonwebtokens, SiKubernetes, SiLaravel, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs,
  SiOpenai, SiPhp, SiPostgresql, SiPostman, SiPrisma, SiReact, SiRedis, SiSupabase, SiTypescript,
} from "react-icons/si";

const logos = {
  React: [SiReact, "#61dafb", "#007794"],
  "React Native": [SiReact, "#61dafb", "#007794"],
  "Next.js": [SiNextdotjs],
  JavaScript: [SiJavascript, "#f7df1e", "#876e00"],
  TypeScript: [SiTypescript, "#70b6ff", "#3178c6"],
  HTML5: [SiHtml5, "#f77c57", "#b83817"],
  CSS: [SiCss, "#a892ff", "#663399"],
  "Node.js": [SiNodedotjs, "#83cd75", "#3e7b39"],
  NestJS: [SiNestjs, "#fb6186", "#d31c48"],
  PHP: [SiPhp, "#b3b8ee", "#51588c"],
  Laravel: [SiLaravel, "#ff7269", "#cb3024"],
  PostgreSQL: [SiPostgresql, "#84b5ec", "#336791"],
  MySQL: [SiMysql, "#76b8d7", "#32658a"],
  Redis: [SiRedis, "#ff726f", "#c3262d"],
  Supabase: [SiSupabase, "#3ecf8e", "#11764b"],
  Prisma: [SiPrisma],
  Docker: [SiDocker, "#59adff", "#1767bc"],
  Kubernetes: [SiKubernetes, "#85a8ff", "#326ce5"],
  Git: [SiGit, "#ff8b70", "#be3825"],
  GitHub: [SiGithub],
  "GitHub Actions": [SiGithubactions, "#82b7ff", "#2860be"],
  JWT: [SiJsonwebtokens],
  Postman: [SiPostman, "#ff9366", "#ab4321"],
  ChatGPT: [SiOpenai],
  Claude: [SiClaude, "#edb299", "#a14c33"],
};

export default function TechnologyLogo({ name }) {
  const logo = logos[name];
  if (!logo) return null;

  const [Icon, darkColor, lightColor] = logo;

  return (
    <Icon
      className="technology-logo"
      aria-hidden="true"
      focusable="false"
      style={{ "--logo-dark": darkColor, "--logo-light": lightColor }}
    />
  );
}
