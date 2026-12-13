import { useEffect, useRef, useState } from "react";
import { FiMenu, FiMoon, FiSlash, FiSun, FiX } from "react-icons/fi";

const links = [
  { id: "home", label: "Início" },
  { id: "projetos", label: "Projetos" },
  { id: "sobre", label: "Sobre" },
  { id: "jornada", label: "Trajetória" },
  { id: "contato", label: "Contato" },
];

export function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Diego Neres Miotta, início">
      <span className="brand-mark" aria-hidden="true">DNM</span>
      <span aria-hidden="true">.DEV</span>
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(() => window.location.hash.slice(1) || "home");
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const menuButton = useRef(null);
  const themeLabel = theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id));
    const initialTarget = document.getElementById(window.location.hash.slice(1));
    initialTarget?.scrollIntoView({ behavior: "instant" });

    function trackSection() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = atBottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= 112);
      setActive(current?.id ?? "home");
    }

    const syncHash = () => {
      setOpen(false);
    };
    trackSection();
    window.addEventListener("scroll", trackSection, { passive: true });
    window.addEventListener("resize", trackSection);
    window.addEventListener("hashchange", syncHash);
    return () => {
      window.removeEventListener("scroll", trackSection);
      window.removeEventListener("resize", trackSection);
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  function handleEscape(event) {
    if (event.key === "Escape" && open) {
      setOpen(false);
      menuButton.current?.focus();
    }
  }

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = nextTheme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    themeColor.content = themeColor.dataset[nextTheme];
    setTheme(nextTheme);

    try {
      window.localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The theme still works for this page when storage is unavailable.
    }
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <div className="shell header-inner">
        <Brand />
        <button
          ref={menuButton}
          type="button"
          className="menu-toggle icon-button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </button>
        <nav id="main-navigation" className={open ? "navigation is-open" : "navigation"} aria-label="Navegação principal">
          {links.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" aria-label={themeLabel} title={themeLabel} onClick={toggleTheme}>
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <button
            className="button button-small button-outline header-resume resume-disabled"
            type="button"
            disabled
            aria-label="Download do CV indisponível"
            title="CV indisponível"
          >
            <FiSlash aria-hidden="true" /> <span>Baixar CV</span>
          </button>
        </div>
      </div>
    </header>
  );
}
