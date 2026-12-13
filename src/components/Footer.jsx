import { FiArrowUp } from "react-icons/fi";
import { profile } from "../data/portfolioData";
import { Brand } from "./Navbar";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-layout">
        <Brand />
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="text-link">Voltar ao início <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
