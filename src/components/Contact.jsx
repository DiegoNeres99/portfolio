import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiMapPin } from "react-icons/fi";
import { profile } from "../data/portfolioData";

export default function Contact() {
  return (
    <section id="contato" className="section contact-section" aria-labelledby="contact-title">
      <div className="shell contact-layout" data-reveal>
        <div>
          <h2 id="contact-title">Vamos conversar<span>.</span></h2>
          <p>Estou aberto a projetos e oportunidades de desenvolvimento Full Stack no Brasil e no exterior.</p>
          <p className="contact-location"><FiMapPin aria-hidden="true" /> {profile.location}</p>
        </div>
        <div className="contact-actions">
          <a className="button button-white" href={`mailto:${profile.email}`}>
            <FiMail aria-hidden="true" /> {profile.email} <FiArrowUpRight aria-hidden="true" />
          </a>
          <div className="contact-social">
            <a href={profile.whatsapp}><FaWhatsapp aria-hidden="true" /> WhatsApp</a>
            <a href={profile.linkedin}><FaLinkedinIn aria-hidden="true" /> LinkedIn</a>
            <a href={profile.github}><FaGithub aria-hidden="true" /> GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
