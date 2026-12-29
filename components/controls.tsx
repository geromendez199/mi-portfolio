"use client";
import { useState } from "react";
import { Sun, Moon, Menu, X, Copy, Check } from "lucide-react";
import { sections, profile } from "../data/portfolio";
export function Header() {
  const [open, toggle] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <a className="logo" href="#inicio" onClick={() => toggle(false)}>
          GM
        </a>
        <nav id="nav" className={open ? "open" : ""}>
          {sections.map((label) => (
            <a
              key={label}
              href={
                "#" +
                label
                  .normalize("NFD")
                  .replace(/\p{M}/gu, "")
                  .toLowerCase()
                  .replaceAll(" ", "-")
              }
              onClick={() => toggle(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex gap-2">
          <button
            className="icon theme"
            aria-label="Cambiar tema"
            onClick={() => {
              const light = document.documentElement.classList.toggle("light");
              try {
                localStorage.theme = light ? "light" : "dark";
              } catch {}
            }}
          >
            <Sun />
            <Moon />
          </button>
          <button
            aria-label="Menú"
            aria-expanded={open}
            aria-controls="nav"
            className="icon menu"
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
export function CopyEmail() {
  const [msg, set] = useState("");
  return (
    <button
      className="pill"
      aria-label="Copiar email"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.email);
          set("Copiado");
        } catch {
          set("Seleccioná el correo para copiarlo");
        }
        setTimeout(() => set(""), 2500);
      }}
    >
      {msg === "Copiado" ? <Check /> : <Copy />}
      <span aria-live="polite">{msg || "Copiar"}</span>
    </button>
  );
}
