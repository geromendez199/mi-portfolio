"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  X,
  Leaf,
  PawPrint,
  AudioLines,
  Wheat,
  Aperture,
  ShoppingBag,
} from "lucide-react";
import { projects, categories, type Project } from "../data/portfolio";
function Preview({ project: p, index }: { project: Project; index: number }) {
  const Icon =
    [Leaf, PawPrint, AudioLines, Wheat, Aperture, ShoppingBag][index] ||
    Aperture;
  return (
    <div className="preview" aria-hidden style={{ backgroundColor: p.color }}>
      {p.image ? (
        <Image
          fill
          src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + p.image}
          alt=""
          sizes="(min-width:768px) 50vw,100vw"
        />
      ) : (
        <div className="browser">
          <small>● ● ●　 {new URL(p.url).hostname}</small>
          <div>
            <Icon />
            {p.name.split(" ")[0]}
          </div>
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  );
}
export default function Projects() {
  const [filter, setFilter] = useState(categories[0]);
  const [p, set] = useState(projects[0]);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <section id="proyectos">
      <h2>
        Proyectos destacados
        <sup>{String(projects.length).padStart(2, "0")}</sup>
      </h2>
      <div className="filters flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            className="pill"
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((item, i) =>
          filter === categories[0] || item.categories.includes(filter) ? (
            <button
              key={item.name}
              className="card"
              aria-haspopup="dialog"
              onClick={() => {
                set(item);
                dialog.current?.showModal();
                dialog.current?.scrollTo(0, 0);
              }}
            >
              <Preview project={item} index={i} />
              <div className="copy">
                <h3>
                  {item.name}
                  <ArrowUpRight />
                </h3>
                <p>{item.subtitle}</p>
                {item.badge && <small>{item.badge}</small>}
              </div>
            </button>
          ) : null,
        )}
      </div>
      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <article>
          <button
            aria-label="Cerrar"
            className="icon float-right"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
          <h2 id="project-title">{p.name}</h2>
          <small>{p.badge || p.categories.join(" · ")}</small>
          <h3>Problema</h3>
          <p>{p.problem}</p>
          <h3>Solución · Sitio público</h3>
          <p>{p.site}</p>
          {p.panel && (
            <>
              <h3>Panel de administración</h3>
              <p>{p.panel}</p>
            </>
          )}
          {p.stack?.length ? (
            <>
              <h3>Stack</h3>
              <p>{p.stack.join(" · ")}</p>
            </>
          ) : null}
          <a
            className="pill primary"
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver sitio <ArrowUpRight />
          </a>
        </article>
      </dialog>
    </section>
  );
}
