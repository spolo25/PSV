import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { projects } from "./projects";
import { idiomaActual } from "../components/SelectorIdioma";
import "./ProjectsPages.css";

const EN = idiomaActual() === "en";

/* ------------------------------------------------------------------ */
/* Tipos de proyecto                                                   */
/* 👉 En projects.ts, "category" debe ser uno de estos nombres o su id */
/* ------------------------------------------------------------------ */
type Tipo = { id: string; es: string; en: string; icono: ReactNode };

const TIPOS: Tipo[] = [
  {
    id: "pre-excavados",
    es: "Pilotes pre-excavados",
    en: "Bored piles",
    icono: <path d="M12 2v4M8.5 6h7M12 6v15M9 9.5l6 1.8M9 13.5l6 1.8M9 17.5l6 1.8" />,
  },
  {
    id: "hincados",
    es: "Pilotes hincados",
    en: "Driven piles",
    icono: <path d="M7 2.5h10v4.5H7ZM12 7v2.5M9.5 9.5h5V21h-5Z" />,
  },
  {
    id: "portuarias",
    es: "Obras portuarias",
    en: "Port works",
    icono: (
      <>
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v14M8 11h8M4 13a8 8 0 0 0 16 0" />
      </>
    ),
  },
    {
    id: "tablestacas",
    es: "Tablestacas",
    en: "Sheet piles",
    icono: <path d="M3 7l3-3 3 3 3-3 3 3 3-3 3 3M6 4v16M12 4v16M18 4v16M3 20h18" />,
  },
  {
    id: "micropilotes",
    es: "Micropilotes",
    en: "Micropiles",
    icono: <path d="M3 4h18M7 4v13l1 3 1-3V4M15 4v13l1 3 1-3V4" />,
  },
  {
    id: "ensayos",
    es: "Ensayos para pilotes",
    en: "Pile testing",
    icono: <path d="M4 20h16M6.5 20v-5M10.5 20V9M14.5 20v-7M18.5 20V5" />,
  },
];

/* ------------------------------------------------------------------ */
/* Tipos de ensayo (segunda fila de filtros)                           */
/* 👉 En projects.ts, a los proyectos de ensayos ponles:               */
/*    ensayo: "pit" | "pda" | "estatica"                               */
/* ------------------------------------------------------------------ */
const ENSAYOS = [
  { id: "pit", es: "Integridad (PIT)", en: "Integrity (PIT)", norma: "ASTM D5882" },
  { id: "pda", es: "Carga dinámica (PDA)", en: "Dynamic load (PDA)", norma: "ASTM D4945" },
  { id: "estatica", es: "Carga estática", en: "Static load", norma: "ASTM D1143" },
];

const iconoTodos = (
  <>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </>
);

// Compara sin importar mayúsculas ni tildes
const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const tipoDe = (categoria: string) =>
  TIPOS.find(
    (tipo) =>
      normalizar(tipo.es) === normalizar(categoria) ||
      normalizar(tipo.en) === normalizar(categoria) ||
      tipo.id === normalizar(categoria)
  );

// Lee el campo "ensayo" del proyecto, aunque no esté en su tipo
const ensayoDe = (p: unknown) => {
  const valor = (p as { ensayo?: string }).ensayo;
  return valor ? normalizar(valor) : "";
};

const nombreTipo = (tipo: Tipo) => (EN ? tipo.en : tipo.es);

/* ------------------------------------------------------------------ */
/* Textos                                                              */
/* ------------------------------------------------------------------ */
const t = EN
  ? {
      inicio: "Home",
      proyectos: "Projects",
      titulo: "Our projects",
      intro:
        "Deep foundation, piling and infrastructure projects across Peru and Latin America.",
      todos: "All projects",
      todosEnsayos: "All tests",
      tipoEnsayo: "Test type",
      filtros: "Filter projects by type",
      filtrosEnsayo: "Filter by test type",
      totalProyectos: "projects",
      totalTipos: "project types",
      verProyecto: "View project",
      detalles: "View details",
      destacado: "Featured project",
      mostrando: (n: number) => `Showing ${n} ${n === 1 ? "project" : "projects"}`,
      compartir: "Share",
      copiado: "Link copied",
      vacio: "There are no projects of this type yet.",
      verTodos: "View all projects",
    }
  : {
      inicio: "Inicio",
      proyectos: "Proyectos",
      titulo: "Nuestros proyectos",
      intro:
        "Proyectos de cimentaciones profundas, pilotaje e infraestructura en el Perú y Latinoamérica.",
      todos: "Todos",
      todosEnsayos: "Todos los ensayos",
      tipoEnsayo: "Tipo de ensayo",
      filtros: "Filtrar proyectos por tipo",
      filtrosEnsayo: "Filtrar por tipo de ensayo",
      totalProyectos: "proyectos",
      totalTipos: "tipos de proyecto",
      verProyecto: "Ver proyecto",
      detalles: "Ver detalles",
      destacado: "Proyecto destacado",
      mostrando: (n: number) => `Mostrando ${n} ${n === 1 ? "proyecto" : "proyectos"}`,
      compartir: "Comparte",
      copiado: "Enlace copiado",
      vacio: "Todavía no hay proyectos de este tipo.",
      verTodos: "Ver todos los proyectos",
    };

const TODOS = "todos";

function Icono({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="portfolio-icono">
      {children}
    </svg>
  );
}

function ProjectsPage() {
  const [filtro, setFiltro] = useState(TODOS);
  const [subEnsayo, setSubEnsayo] = useState(TODOS);
  const [copiado, setCopiado] = useState(false);

  // Cuántos proyectos hay de cada tipo
  const conteo = useMemo(() => {
    const c: Record<string, number> = {};
    projects.forEach((p) => {
      const tipo = tipoDe(p.category);
      if (tipo) c[tipo.id] = (c[tipo.id] ?? 0) + 1;
    });
    return c;
  }, []);

  // Cuántos proyectos hay de cada tipo de ensayo
  const conteoEnsayos = useMemo(() => {
    const c: Record<string, number> = {};
    projects
      .filter((p) => tipoDe(p.category)?.id === "ensayos")
      .forEach((p) => {
        const e = ensayoDe(p);
        if (e) c[e] = (c[e] ?? 0) + 1;
      });
    return c;
  }, []);

  const tiposConProyectos = TIPOS.filter((tipo) => conteo[tipo.id]).length;

  const cambiarFiltro = (id: string) => {
    setFiltro(id);
    setSubEnsayo(TODOS);
  };

  const visibles = projects.filter((p) => {
    if (filtro === TODOS) return true;
    if (tipoDe(p.category)?.id !== filtro) return false;
    if (filtro === "ensayos" && subEnsayo !== TODOS) {
      return ensayoDe(p) === subEnsayo;
    }
    return true;
  });

  const compartir = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        window.setTimeout(() => setCopiado(false), 2200);
      }
    } catch {
      /* el usuario canceló */
    }
  };

  return (
    <main className="portfolio-page">
      {/* ============ ENCABEZADO ============ */}
      <section className="portfolio-hero" translate="no">
        <div className="portfolio-container">
          <div className="portfolio-hero-top">
            <nav className="portfolio-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">{t.inicio}</Link>
              <span className="portfolio-breadcrumb-sep" aria-hidden="true">›</span>
              <span aria-current="page">{t.proyectos}</span>
            </nav>

            <button type="button" className="portfolio-share" onClick={compartir}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="18" cy="5" r="2.5" />
                <circle cx="6" cy="12" r="2.5" />
                <circle cx="18" cy="19" r="2.5" />
                <path d="M8.2 10.9 15.8 6.1M8.2 13.1l7.6 4.8" />
              </svg>
              <span className="portfolio-share-texto" aria-live="polite">
                {copiado ? t.copiado : t.compartir}
              </span>
            </button>
          </div>

          <div className="portfolio-hero-main">
            <div>
              <h1>{t.titulo}</h1>
              <p className="portfolio-intro">{t.intro}</p>
            </div>

            <dl className="portfolio-totales">
              <div>
                <dt>{t.totalProyectos}</dt>
                <dd>{projects.length}</dd>
              </div>
              <div>
                <dt>{t.totalTipos}</dt>
                <dd>{tiposConProyectos || TIPOS.length}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* ============ FILTROS POR TIPO ============ */}
      <div className="portfolio-container">
        <div className="portfolio-tabs" role="group" aria-label={t.filtros} translate="no">
          <button
            type="button"
            className={filtro === TODOS ? "is-activo" : ""}
            aria-pressed={filtro === TODOS}
            onClick={() => cambiarFiltro(TODOS)}
          >
            <Icono>{iconoTodos}</Icono>
            {t.todos}
            <span className="portfolio-tab-num">{projects.length}</span>
          </button>

          {TIPOS.map((tipo) => {
            const n = conteo[tipo.id] ?? 0;
            return (
              <button
                key={tipo.id}
                type="button"
                className={`${filtro === tipo.id ? "is-activo" : ""} ${n === 0 ? "is-vacio" : ""}`}
                aria-pressed={filtro === tipo.id}
                onClick={() => cambiarFiltro(tipo.id)}
              >
                <Icono>{tipo.icono}</Icono>
                {nombreTipo(tipo)}
                <span className="portfolio-tab-num">{n}</span>
              </button>
            );
          })}
        </div>

        {/* Segunda fila: tipo de ensayo (solo con "Ensayos para pilotes") */}
        {filtro === "ensayos" && (
          <div
            className="portfolio-subtabs"
            role="group"
            aria-label={t.filtrosEnsayo}
            translate="no"
          >
            <span className="portfolio-subtabs-label">{t.tipoEnsayo}</span>

            <button
              type="button"
              className={subEnsayo === TODOS ? "is-activo" : ""}
              aria-pressed={subEnsayo === TODOS}
              onClick={() => setSubEnsayo(TODOS)}
            >
              {t.todosEnsayos}
              <span className="portfolio-subtab-num">{conteo.ensayos ?? 0}</span>
            </button>

            {ENSAYOS.map((e) => {
              const n = conteoEnsayos[e.id] ?? 0;
              return (
                <button
                  key={e.id}
                  type="button"
                  className={`${subEnsayo === e.id ? "is-activo" : ""} ${n === 0 ? "is-vacio" : ""}`}
                  aria-pressed={subEnsayo === e.id}
                  onClick={() => setSubEnsayo(e.id)}
                >
                  <span className="portfolio-subtab-texto">
                    {EN ? e.en : e.es}
                    <small>{e.norma}</small>
                  </span>
                  <span className="portfolio-subtab-num">{n}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ============ LISTA DE PROYECTOS ============ */}
      <section className="portfolio-list">
        <div className="portfolio-container">
          {visibles.length === 0 ? (
            <div className="portfolio-vacio" translate="no">
              <p>{t.vacio}</p>
              <button type="button" onClick={() => cambiarFiltro(TODOS)}>
                {t.verTodos}
              </button>
            </div>
          ) : (
            <div className="portfolio-grid" key={`${filtro}-${subEnsayo}`}>
              {visibles.map((project, index) => {
                const tipo = tipoDe(project.category);
                const ensayo = ENSAYOS.find((e) => e.id === ensayoDe(project));
                const destacado = filtro === TODOS && index === 0;

                return (
                  <article
                    className={`portfolio-card ${destacado ? "is-destacado" : ""}`}
                    key={project.slug}
                    style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
                  >
                    <Link
                      to={`/proyectos/${project.slug}`}
                      className="portfolio-card-image"
                      aria-label={`${t.verProyecto}: ${project.title}`}
                    >
                      <img
                        src={project.cover}
                        alt={project.title}
                        loading={index < 3 ? "eager" : "lazy"}
                      />

                      <span className="portfolio-card-tipo" translate="no">
                        {tipo && <Icono>{tipo.icono}</Icono>}
                        {tipo ? nombreTipo(tipo) : project.category}
                        {ensayo && ` · ${EN ? ensayo.en : ensayo.es}`}
                      </span>
                    </Link>

                    <div className="portfolio-card-content">
                      {destacado && (
                        <span className="portfolio-destacado" translate="no">
                          {t.destacado}
                        </span>
                      )}

                      <h3>
                        <Link to={`/proyectos/${project.slug}`}>{project.title}</Link>
                      </h3>

                      <p className="portfolio-location">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
                          <circle cx="12" cy="9.5" r="2.5" />
                        </svg>
                        {project.location}
                      </p>

                      <p className="portfolio-summary">{project.summary}</p>

                      <Link
                        to={`/proyectos/${project.slug}`}
                        className="portfolio-read-more"
                        translate="no"
                      >
                        {t.detalles}
                        <span aria-hidden="true">
                          <svg viewBox="0 0 24 24">
                            <path d="M5 12h14M13 6l6 6-6 6" />
                          </svg>
                        </span>
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <p className="portfolio-count" translate="no">
            {t.mostrando(visibles.length)}
          </p>
        </div>
      </section>
    </main>
  );
}

export default ProjectsPage;