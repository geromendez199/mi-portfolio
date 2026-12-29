import { profile as p, experience, stack, education } from "../data/portfolio";
import { Header, CopyEmail } from "../components/controls";
import Projects from "../components/projects";
import {
  ArrowDown,
  Download,
  MapPin,
  ArrowUpRight,
  Mail,
  MessageCircle,
  Code2,
  PanelsTopLeft,
  ShoppingCart,
  Wrench,
  Languages,
} from "lucide-react";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <a className="skip" href="#inicio">
        Saltar al contenido
      </a>
      <Header />
      <main className="wrap" id="inicio">
        <div className="hero">
          <div className="intro">
            <div className="status">
              <i />
              {p.status}
            </div>
            <h1>
              {p.name.split(" ")[0]}
              <br />
              {p.name.split(" ")[1]}
              <span>.</span>
            </h1>
            <div className="role">
              {p.title.split(" | ")[0]}
              <span className="separator"> | </span>
              {p.title.split(" | ")[1]}
            </div>
            <p>{p.bio.split(". ")[1]}.</p>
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
          </div>
          <div className="visual">
            <div className="orbit" />
            <Image
              unoptimized
              priority
              src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/forma0.webp"}
              width={1200}
              height={1200}
              alt=""
            />
            <small>
              <MapPin /> Rafaela, AR
            </small>
          </div>
        </div>
        <Projects />
        <section id="experiencia">
          <div className="about">
            <h2>Sobre mí</h2>
            <p>{p.bio}</p>
          </div>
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
          <div className="grid md:grid-cols-2 gap-4">
            {stack.map(([name, list], i) => {
              const Icon =
                [Code2, PanelsTopLeft, ShoppingCart, Wrench, Languages][i] ||
                Code2;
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
        <section id="educación">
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
        <footer id="contacto">
          <h2>
            Hablemos<span>.</span>
          </h2>
          <p>
            {p.status} · {p.location}
          </p>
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
        </footer>
      </main>
    </>
  );
}
