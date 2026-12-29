import { profile as p, experience, stack, education } from "../data/portfolio";
import { Header, CopyEmail } from "../components/controls";
import Projects from "../components/projects";
import {
  ArrowDown,
  Download,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Code2,
  Database,
  PanelsTopLeft,
  ShoppingCart,
  Wrench,
  Languages,
} from "lucide-react";

export default function Home() {
  return (
    <>
      <a className="skip" href="#inicio">
        Saltar al contenido
      </a>
      <Header />
      <main className="wrap" id="inicio">
        <div className="hero">
          <h1>{p.name}</h1>
          <div className="intro">
            <div className="role">{p.title}</div>
            <small className="availability">
              {p.location} · {p.availability}
            </small>
            <p>{p.intro}</p>
            <div className="actions">
              <a className="pill primary" href="#proyectos">
                Ver proyectos <ArrowDown />
              </a>
              <a
                className="pill"
                href={(process.env.NEXT_PUBLIC_BASE_PATH || "") + p.cv}
                download
              >
                <Download /> Descargar CV
              </a>
            </div>
            <div className="quick">
              <a href={p.linkedin}>
                LinkedIn <ArrowUpRight />
              </a>
              <a href={p.github}>
                GitHub <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>
        <Projects />
        <section id="sobre-mi" className="about">
          <h2>Sobre mí</h2>
          <p>{p.bio}</p>
        </section>
        <section id="experiencia">
          <h2>Experiencia</h2>
          {experience.map(([role, company, date, city, description]) => (
            <div className="row" key={role}>
              <small>{date}</small>
              <div>
                <h3>{role}</h3>
                <span>
                  {company}
                  {city && " · " + city}
                </span>
                <p className="whitespace-pre-line">{description}</p>
              </div>
            </div>
          ))}
        </section>
        <section id="stack">
          <h2>Stack y habilidades</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 md:auto-rows-fr gap-4">
            {stack.map(([name, list], i) => {
              const Icon =
                [
                  Code2,
                  PanelsTopLeft,
                  Database,
                  ShoppingCart,
                  Wrench,
                  Languages,
                ][i] || Code2;
              return (
                <article className="card copy" key={name}>
                  <Icon />
                  <h3>{name}</h3>
                  <p>{list}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section id="educacion">
          <h2>Educación</h2>
          {education.map(([title, place, date]) => (
            <div className="row" key={title}>
              <small>{date}</small>
              <div>
                <h3>{title}</h3>
                <p>{place}</p>
              </div>
            </div>
          ))}
        </section>
        <section id="contacto">
          <h2>Hablemos</h2>
          <p>{p.status}</p>
          <div className="actions">
            <a className="pill primary" href={"mailto:" + p.email}>
              <Mail />
              {p.email}
            </a>
            <CopyEmail />
          </div>
          <div className="actions">
            <a href={p.whatsapp}>
              <MessageCircle />
              WhatsApp · {p.phone}
            </a>
            <a href={p.linkedin}>
              LinkedIn
              <ArrowUpRight />
            </a>
            <a href={p.github}>
              GitHub
              <ArrowUpRight />
            </a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>{p.name}</span>
        <span>{p.location}</span>
        <span>{new Date().getFullYear()}</span>
      </footer>
    </>
  );
}
