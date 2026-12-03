import { useMemo, useState } from "react";
import type { SyntheticEvent } from "react";
import { Link } from "react-router-dom";
import {
  EN,
  CATEGORIAS,
  PUBLICACIONES,
  titulo,
  resumen,
  nombreCategoria,
  formatoFecha,
  normalizar,
  Icono,
} from "./publicacionesData";
import type { Categoria, Publicacion } from "./publicacionesData";

// Ruta de cada publicación: /publicaciones/<slug>
const RUTA_DETALLE = "/publicaciones";

/* ---------- Textos ---------- */
const t = EN
  ? {
      titulo: "News and publications",
      intro: "News, achievements and updates from the PSV team.",
      buscar: "Search publications",
      todas: "All",
      reciente: "Latest",
      leer: "Read more",
      publicaciones: (n: number) => (n === 1 ? "Publication" : "Publications"),
      mostrando: (n: number) => `Showing ${n} publication${n === 1 ? "" : "s"}`,
      vacioTitulo: "No publications here yet",
      vacioTexto: "Try another category or search term.",
      vacioBoton: "See all publications",
      limpiar: "Clear search",
    }
  : {
      titulo: "Noticias y publicaciones",
      intro: "Novedades, logros y actualizaciones del equipo PSV.",
      buscar: "Buscar publicaciones",
      todas: "Todas",
      reciente: "Lo más reciente",
      leer: "Leer más",
      publicaciones: (n: number) => (n === 1 ? "Publicación" : "Publicaciones"),
      mostrando: (n: number) => `Mostrando ${n} publicaci${n === 1 ? "ón" : "ones"}`,
      vacioTitulo: "Aún no hay publicaciones aquí",
      vacioTexto: "Prueba con otra categoría o con otra búsqueda.",
      vacioBoton: "Ver todas las publicaciones",
      limpiar: "Borrar búsqueda",
    };

function Flecha() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ocultarSiFalla(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

/* ---------- Tarjetas ---------- */
function Etiqueta({ cat }: { cat: Categoria }) {
  return (
    <span className="pub-etiqueta">
      <Icono id={cat} />
      {nombreCategoria(cat)}
    </span>
  );
}

function Destacada({ p }: { p: Publicacion }) {
  const ruta = `${RUTA_DETALLE}/${p.slug}`;
  return (
    <article className="pub-destacada">
      <div className="pub-destacada-foto">
        <img src={p.imagen} alt="" onError={ocultarSiFalla} />
        <Etiqueta cat={p.categoria} />
      </div>

      <div className="pub-destacada-texto">
        <p className="pub-kicker">{t.reciente}</p>
        <time className="pub-fecha" dateTime={p.fecha}>
          {formatoFecha(p.fecha)}
        </time>
        <h2>
          {/* El enlace del título cubre toda la tarjeta */}
          <Link to={ruta} className="pub-enlace">
            {titulo(p)}
          </Link>
        </h2>
        <p className="pub-resumen">{resumen(p)}</p>
        <span className="pub-leer" aria-hidden="true">
          {t.leer}
          <span className="pub-leer-flecha">
            <Flecha />
          </span>
        </span>
      </div>
    </article>
  );
}

function Tarjeta({ p }: { p: Publicacion }) {
  const ruta = `${RUTA_DETALLE}/${p.slug}`;
  return (
    <article className="pub-tarjeta">
      <div className="pub-tarjeta-foto">
        <img src={p.imagen} alt="" loading="lazy" onError={ocultarSiFalla} />
        <Etiqueta cat={p.categoria} />
      </div>
      <div className="pub-tarjeta-texto">
        <time className="pub-fecha" dateTime={p.fecha}>
          {formatoFecha(p.fecha)}
        </time>
        <h3>
          <Link to={ruta} className="pub-enlace">
            {titulo(p)}
          </Link>
        </h3>
        <p className="pub-resumen">{resumen(p)}</p>
        <span className="pub-leer" aria-hidden="true">
          {t.leer}
          <span className="pub-leer-flecha">
            <Flecha />
          </span>
        </span>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* ESTILOS — Fondo blanco · Gris #575756 · Montserrat                  */
/* ------------------------------------------------------------------ */
const ESTILOS = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap");

.pub-page {
  --psv-azul: #253c7f;
  --psv-azul-medio: #354080;
  --psv-celeste: #4f8cb9;
  --psv-celeste-claro: #c0d3e9;
  --psv-gris: #575756;
  --psv-fondo: #ffffff;
  --psv-tinte: rgba(192, 211, 233, 0.4); /* celeste suave para círculos y contadores */
  --psv-texto: #575756;
  --psv-borde: #e3e3e3;
  --psv-fuente: "Montserrat", "Helvetica Neue", Arial, sans-serif;

  padding-bottom: 110px;
  background: #ffffff;
  color: var(--psv-texto);
  font-family: var(--psv-fuente);
}

.pub-container {
  width: min(1180px, 100% - 48px);
  margin-inline: auto;
}

.pub-icono {
  width: 17px;
  height: 17px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Encabezado (blanco con cuadrícula suave) ---------- */
.pub-hero {
  position: relative;
  padding: 36px 0 84px;
  border-bottom: 1px solid var(--psv-borde);
  background-color: #ffffff;
  background-image:
    linear-gradient(rgba(37, 60, 127, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 60, 127, 0.05) 1px, transparent 1px);
  background-size: 44px 44px;
}

.pub-hero-contenido {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 40px;
  align-items: center;
}

.pub-hero h1 {
  margin: 0 0 14px;
  font-family: var(--psv-fuente);
  font-size: clamp(34px, 4.6vw, 58px);
  line-height: 1.08;
  font-weight: 800;
  color: var(--psv-azul);
}

.pub-hero-intro {
  margin: 0 0 32px;
  font-size: 16px;
  line-height: 1.7;
  color: var(--psv-texto);
}

.pub-buscador {
  position: relative;
  max-width: 420px;
}

.pub-buscador .pub-icono {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  width: 18px;
  height: 18px;
  color: var(--psv-celeste);
  pointer-events: none;
}

.pub-buscador input {
  width: 100%;
  box-sizing: border-box;
  padding: 14px 48px 14px 48px;
  font: inherit;
  font-size: 14px;
  color: var(--psv-azul);
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 999px;
  box-shadow: 0 8px 24px rgba(37, 60, 127, 0.06);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.pub-buscador input::placeholder {
  color: var(--psv-gris);
  opacity: 0.8;
}

.pub-buscador input:focus {
  outline: none;
  border-color: var(--psv-celeste);
  box-shadow: 0 0 0 4px rgba(79, 140, 185, 0.15);
}

.pub-limpiar {
  position: absolute;
  right: 10px;
  top: 50%;
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--psv-tinte);
  color: var(--psv-gris);
  cursor: pointer;
  font-size: 18px;
  line-height: 1;
}

.pub-limpiar:hover {
  color: var(--psv-azul);
}

/* Contador de la derecha */
.pub-contador {
  min-width: 150px;
  padding: 24px 28px;
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 18px;
  box-shadow: 0 18px 40px rgba(37, 60, 127, 0.1);
}

.pub-contador strong {
  display: block;
  font-size: 42px;
  line-height: 1;
  font-weight: 800;
  color: var(--psv-azul);
}

.pub-contador span {
  display: block;
  margin-top: 10px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--psv-gris);
}

/* ---------- Filtros (montados sobre el borde) ---------- */
.pub-filtros-zona {
  position: relative;
  z-index: 2;
  margin-top: -28px;
}

.pub-filtros {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin: 0;
  padding: 4px 4px 12px;
  list-style: none;
  overflow-x: auto;
  scrollbar-width: none;
}

.pub-filtros::-webkit-scrollbar {
  display: none;
}

.pub-filtro {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 13px 18px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--psv-azul);
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 999px;
  box-shadow: 0 10px 24px rgba(37, 60, 127, 0.08);
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s, box-shadow 0.2s, transform 0.2s;
}

.pub-filtro:hover {
  transform: translateY(-2px);
  box-shadow: 0 14px 28px rgba(37, 60, 127, 0.12);
}

.pub-filtro.is-vacio:not(.is-activo) {
  color: var(--psv-gris);
  opacity: 0.7;
}

.pub-filtro.is-activo {
  color: #fff;
  background: linear-gradient(135deg, var(--psv-azul-medio), var(--psv-azul));
  border-color: transparent;
  box-shadow: 0 14px 30px rgba(37, 60, 127, 0.35);
}

.pub-filtro:focus-visible {
  outline: 3px solid var(--psv-celeste-claro);
  outline-offset: 2px;
}

.pub-filtro-num {
  min-width: 22px;
  padding: 2px 7px;
  box-sizing: border-box;
  font-size: 11px;
  text-align: center;
  border-radius: 999px;
  background: var(--psv-tinte);
  color: var(--psv-azul);
}

.pub-filtro.is-activo .pub-filtro-num {
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
}

/* ---------- Lista ---------- */
.pub-lista {
  padding-top: 64px;
}

.pub-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--psv-celeste);
}

.pub-kicker::before {
  content: "";
  width: 26px;
  height: 2px;
  background: currentColor;
}

.pub-fecha {
  display: block;
  margin-bottom: 10px;
  font-size: 12px;
  font-weight: 600;
  color: var(--psv-celeste);
}

.pub-resumen {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.75;
  color: var(--psv-texto);
}

.pub-etiqueta {
  position: absolute;
  left: 14px;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 7px 13px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--psv-azul);
  background: #fff;
  border-radius: 999px;
  box-shadow: 0 4px 14px rgba(20, 32, 74, 0.15);
}

.pub-etiqueta .pub-icono {
  width: 14px;
  height: 14px;
  color: var(--psv-celeste);
}

.pub-leer {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-top: 26px;
  font-size: 14px;
  font-weight: 600;
  color: var(--psv-azul);
}

.pub-leer-flecha {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: var(--psv-tinte);
  color: var(--psv-azul);
  transition: background-color 0.2s, color 0.2s, transform 0.2s;
}

.pub-leer-flecha svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Toda la tarjeta es clicable */
.pub-enlace {
  color: var(--psv-azul);
  text-decoration: none;
}

.pub-enlace::after {
  content: "";
  position: absolute;
  inset: 0;
  z-index: 1;
}

.pub-enlace:focus-visible {
  outline: none;
}

.pub-destacada:focus-within,
.pub-tarjeta:focus-within {
  outline: 3px solid var(--psv-celeste);
  outline-offset: 3px;
}

/* Destacada */
.pub-destacada {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  max-width: 940px;
  margin-inline: auto;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(37, 60, 127, 0.1);
  transition: box-shadow 0.25s, transform 0.25s;
}

.pub-destacada:hover {
  transform: translateY(-3px);
  box-shadow: 0 30px 70px rgba(37, 60, 127, 0.16);
}

.pub-destacada-foto,
.pub-tarjeta-foto {
  position: relative;
  overflow: hidden;
  background: linear-gradient(160deg, var(--psv-celeste-claro), var(--psv-celeste));
}

.pub-destacada-foto {
  min-height: 360px;
}

.pub-destacada-foto img,
.pub-tarjeta-foto img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}

.pub-destacada:hover .pub-destacada-foto img,
.pub-tarjeta:hover .pub-tarjeta-foto img {
  transform: scale(1.04);
}

.pub-destacada-texto {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 44px 40px;
}

.pub-destacada h2 {
  margin: 0 0 16px;
  font-family: var(--psv-fuente);
  font-size: clamp(22px, 2.2vw, 27px);
  line-height: 1.25;
  font-weight: 800;
}

.pub-destacada:hover .pub-leer-flecha,
.pub-tarjeta:hover .pub-leer-flecha {
  background: var(--psv-azul);
  color: #fff;
  transform: translateX(3px);
}

.pub-mostrando {
  margin: 36px 0 0;
  text-align: center;
  font-size: 13px;
  color: var(--psv-gris);
}

/* Cuadrícula */
.pub-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
  margin-top: 40px;
}

.pub-tarjeta {
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 18px;
  box-shadow: 0 16px 40px rgba(37, 60, 127, 0.08);
  transition: box-shadow 0.25s, transform 0.25s;
}

.pub-tarjeta:hover {
  box-shadow: 0 24px 50px rgba(37, 60, 127, 0.14);
  transform: translateY(-3px);
}

.pub-tarjeta-foto {
  aspect-ratio: 16 / 10;
}

.pub-tarjeta-texto {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 24px 26px 28px;
}

.pub-tarjeta h3 {
  margin: 0 0 12px;
  font-family: var(--psv-fuente);
  font-size: 17px;
  line-height: 1.35;
  font-weight: 700;
}

.pub-tarjeta .pub-resumen {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.pub-tarjeta .pub-leer {
  margin-top: auto;
  padding-top: 20px;
}

/* Vacío */
.pub-vacio {
  max-width: 460px;
  margin: 0 auto;
  padding: 56px 32px;
  text-align: center;
  background: #fff;
  border-radius: 20px;
  border: 1.5px dashed var(--psv-celeste-claro);
}

.pub-vacio-icono {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  margin: 0 auto 18px;
  border-radius: 50%;
  background: var(--psv-tinte);
  color: var(--psv-celeste);
}

.pub-vacio-icono .pub-icono {
  width: 26px;
  height: 26px;
}

.pub-vacio h2 {
  margin: 0 0 8px;
  font-family: var(--psv-fuente);
  font-weight: 800;
  font-size: 20px;
  color: var(--psv-azul);
}

.pub-vacio p {
  margin: 0 0 24px;
  color: var(--psv-texto);
}

.pub-vacio button {
  padding: 13px 24px;
  font: inherit;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background: var(--psv-azul);
  border: 0;
  border-radius: 999px;
  cursor: pointer;
  transition: background 0.2s;
}

.pub-vacio button:hover {
  background: var(--psv-celeste);
}

@media (prefers-reduced-motion: reduce) {
  .pub-destacada,
  .pub-destacada-foto img,
  .pub-tarjeta,
  .pub-tarjeta-foto img,
  .pub-filtro,
  .pub-leer-flecha {
    transition: none;
  }
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .pub-destacada {
    grid-template-columns: 1fr;
  }

  .pub-destacada-foto {
    min-height: 0;
    aspect-ratio: 16 / 10;
  }

  .pub-destacada-texto {
    padding: 30px 26px;
  }

  .pub-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .pub-filtros {
    justify-content: flex-start;
  }
}

@media (max-width: 700px) {
  .pub-hero-contenido {
    grid-template-columns: 1fr;
  }

  .pub-contador {
    display: none;
  }

  .pub-buscador {
    max-width: none;
  }
}

@media (max-width: 600px) {
  .pub-grid {
    grid-template-columns: 1fr;
  }
}
`;

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */
function PublicacionesPage() {
  const [filtro, setFiltro] = useState<Categoria | "todas">("todas");
  const [busqueda, setBusqueda] = useState("");

  const ordenadas = useMemo(
    () => [...PUBLICACIONES].sort((a, b) => b.fecha.localeCompare(a.fecha)),
    []
  );

  const conteo = (id: Categoria | "todas") =>
    id === "todas" ? ordenadas.length : ordenadas.filter((p) => p.categoria === id).length;

  const visibles = useMemo(() => {
    const q = normalizar(busqueda.trim());
    return ordenadas.filter((p) => {
      if (filtro !== "todas" && p.categoria !== filtro) return false;
      if (!q) return true;
      return normalizar(`${titulo(p)} ${resumen(p)}`).includes(q);
    });
  }, [ordenadas, filtro, busqueda]);

  const [destacada, ...resto] = visibles;

  const verTodas = () => {
    setFiltro("todas");
    setBusqueda("");
  };

  const filtros: (Categoria | "todas")[] = ["todas", ...CATEGORIAS.map((c) => c.id)];

  return (
    <main className="pub-page">
      <style>{ESTILOS}</style>

      {/* ============ ENCABEZADO ============ */}
      <section className="pub-hero">
        <div className="pub-container pub-hero-contenido">
          <div>
            <h1>{t.titulo}</h1>
            <p className="pub-hero-intro">{t.intro}</p>

            <div className="pub-buscador" role="search">
              <svg className="pub-icono" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16l4 4" />
              </svg>
              <input
                type="search"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder={t.buscar}
                aria-label={t.buscar}
              />
              {busqueda && (
                <button
                  type="button"
                  className="pub-limpiar"
                  onClick={() => setBusqueda("")}
                  aria-label={t.limpiar}
                >
                  ×
                </button>
              )}
            </div>
          </div>

          <div className="pub-contador">
            <strong className="notranslate" translate="no">
              {ordenadas.length}
            </strong>
            <span>{t.publicaciones(ordenadas.length)}</span>
          </div>
        </div>
      </section>

      {/* ============ FILTROS ============ */}
      <div className="pub-container pub-filtros-zona">
        <ul className="pub-filtros">
          {filtros.map((id) => {
            const n = conteo(id);
            return (
              <li key={id}>
                <button
                  type="button"
                  className={`pub-filtro ${filtro === id ? "is-activo" : ""} ${
                    n === 0 ? "is-vacio" : ""
                  }`}
                  aria-pressed={filtro === id}
                  onClick={() => setFiltro(id)}
                >
                  <Icono id={id} />
                  {id === "todas" ? t.todas : nombreCategoria(id)}
                  <span className="pub-filtro-num">{n}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* ============ LISTA ============ */}
      <section className="pub-container pub-lista">
        {destacada ? (
          <>
            <Destacada p={destacada} />
            {resto.length > 0 && (
              <div className="pub-grid">
                {resto.map((p) => (
                  <Tarjeta key={p.slug} p={p} />
                ))}
              </div>
            )}
            <p className="pub-mostrando" aria-live="polite">
              {t.mostrando(visibles.length)}
            </p>
          </>
        ) : (
          <div className="pub-vacio">
            <span className="pub-vacio-icono">
              <Icono id={filtro} />
            </span>
            <h2>{t.vacioTitulo}</h2>
            <p>{t.vacioTexto}</p>
            <button type="button" onClick={verTodas}>
              {t.vacioBoton}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default PublicacionesPage;