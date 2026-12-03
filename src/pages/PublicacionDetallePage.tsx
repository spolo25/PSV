import { useEffect, useState } from "react";
import type { SyntheticEvent } from "react";
import { Link, useParams } from "react-router-dom";
import {
  EN,
  PUBLICACIONES,
  titulo,
  resumen,
  nombreCategoria,
  formatoFecha,
  Icono,
} from "./publicacionesData";
import type { Bloque } from "./publicacionesData";

const RUTA_LISTA = "/publicaciones";

const t = EN
  ? {
      inicio: "Home",
      publicaciones: "Publications",
      volver: "Back to publications",
      compartir: "Share",
      copiar: "Copy link",
      copiado: "Link copied",
      mas: "More publications",
      verTodas: "See all",
      noEncontrada: "Publication not found",
      noEncontradaTexto: "It may have been moved or the link is incorrect.",
      cerrar: "Close",
      anterior: "Previous photo",
      siguiente: "Next photo",
      ampliar: "Enlarge photo",
    }
  : {
      inicio: "Inicio",
      publicaciones: "Publicaciones",
      volver: "Volver a publicaciones",
      compartir: "Compartir",
      copiar: "Copiar enlace",
      copiado: "Enlace copiado",
      mas: "Más publicaciones",
      verTodas: "Ver todas",
      noEncontrada: "No encontramos esta publicación",
      noEncontradaTexto: "Puede que se haya movido o que el enlace sea incorrecto.",
      cerrar: "Cerrar",
      anterior: "Foto anterior",
      siguiente: "Foto siguiente",
      ampliar: "Ampliar foto",
    };

type Foto = Extract<Bloque, { foto: string }>;
const esFoto = (b: Bloque): b is Foto => "foto" in b;

function ocultarSiFalla(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

function Svg({ d }: { d: string }) {
  return (
    <svg className="det-svg" viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const FLECHA = "M5 12h14M13 6l6 6-6 6";
const FLECHA_IZQ = "M19 12H5M11 6l-6 6 6 6";
const EXTERNO = "M7 17L17 7M9 7h8v8";
const ENLACE =
  "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1";

/* ------------------------------------------------------------------ */
/* ESTILOS — Fondo blanco · Gris #575756 · Montserrat                  */
/* ------------------------------------------------------------------ */
const ESTILOS = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap");

.det-page {
  --psv-azul: #253c7f;
  --psv-azul-medio: #354080;
  --psv-celeste: #4f8cb9;
  --psv-celeste-claro: #c0d3e9;
  --psv-gris: #575756;
  --psv-fondo: #ffffff;
  --psv-texto: #575756;
  --psv-borde: #e3e3e3;
  --psv-fuente: "Montserrat", "Helvetica Neue", Arial, sans-serif;

  padding-bottom: 110px;
  background: #ffffff;
  color: var(--psv-texto);
  font-family: var(--psv-fuente);
}

.det-container {
  width: min(1180px, 100% - 48px);
  margin-inline: auto;
}

.det-svg,
.det-page .pub-icono {
  width: 18px;
  height: 18px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Encabezado (fondo blanco con cuadrícula suave) ---------- */
.det-hero {
  padding: 64px 0 170px;
  background-color: #ffffff;
  background-image:
    linear-gradient(rgba(37, 60, 127, 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(37, 60, 127, 0.045) 1px, transparent 1px);
  background-size: 44px 44px;
  border-bottom: 1px solid var(--psv-borde);
}

.det-migas {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 44px;
  font-size: 13px;
  color: var(--psv-gris);
}

.det-migas a {
  color: inherit;
  text-decoration: none;
}

.det-migas a:hover {
  color: var(--psv-azul);
}

.det-migas [aria-current] {
  max-width: 40ch;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: var(--psv-azul);
  font-weight: 600;
}

.det-cabecera {
  max-width: 860px;
}

.det-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px;
  margin-bottom: 22px;
}

.det-etiqueta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 600;
  color: var(--psv-azul);
  background: #fff;
  border: 1px solid var(--psv-borde);
  border-radius: 999px;
}

.det-etiqueta .pub-icono {
  width: 15px;
  height: 15px;
  color: var(--psv-celeste);
  stroke-width: 1.8;
}

.det-fecha {
  font-size: 13px;
  font-weight: 600;
  color: var(--psv-celeste);
}

.det-hero h1 {
  margin: 0 0 22px;
  font-family: var(--psv-fuente);
  font-size: clamp(30px, 4vw, 50px);
  line-height: 1.1;
  font-weight: 800;
  color: var(--psv-azul);
}

.det-entrada {
  max-width: 62ch;
  margin: 0;
  font-size: 17px;
  line-height: 1.75;
  color: var(--psv-texto);
}

/* ---------- Portada ---------- */
.det-portada {
  position: relative;
  margin: -130px 0 0;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  background: linear-gradient(160deg, var(--psv-celeste-claro), var(--psv-celeste));
  box-shadow: 0 30px 60px rgba(37, 60, 127, 0.14);
}

.det-portada img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
}

/* ---------- Cuerpo ---------- */
.det-cuerpo {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 72px;
  margin-top: 72px;
}

.det-lateral {
  position: sticky;
  top: 120px;
  align-self: start;
}

.det-lateral-titulo {
  display: block;
  margin-bottom: 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--psv-gris);
}

.det-compartir {
  display: grid;
  gap: 8px;
  margin: 0 0 32px;
  padding: 0 0 32px;
  list-style: none;
  border-bottom: 1px solid var(--psv-borde);
}

.det-compartir a,
.det-compartir button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  box-sizing: border-box;
  padding: 11px 14px;
  font: inherit;
  font-size: 13px;
  font-weight: 600;
  color: var(--psv-azul);
  text-decoration: none;
  background: #fff;
  border: 1px solid var(--psv-borde);
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.det-compartir a:hover,
.det-compartir button:hover {
  border-color: var(--psv-celeste);
  background: rgba(192, 211, 233, 0.25);
}

.det-compartir .det-svg {
  width: 15px;
  height: 15px;
  color: var(--psv-celeste);
}

.det-volver {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  font-weight: 600;
  color: var(--psv-azul);
  text-decoration: none;
}

.det-volver:hover {
  color: var(--psv-celeste);
}

.det-texto {
  max-width: 70ch;
}

.det-texto p {
  margin: 0 0 24px;
  font-size: 16px;
  line-height: 1.9;
  color: var(--psv-texto);
}

.det-texto > p:first-child::first-letter {
  float: left;
  margin: 6px 12px 0 0;
  font-size: 58px;
  line-height: 0.85;
  font-weight: 800;
  color: var(--psv-azul);
}

/* Fotos dentro del texto */
.det-foto {
  margin: 40px 0;
}

.det-foto button {
  display: grid;
  place-items: center;
  width: 100%;
  padding: 24px;
  box-sizing: border-box;
  background: #ffffff;
  border: 1px solid var(--psv-borde);
  cursor: zoom-in;
}

.det-foto img {
  max-width: 100%;
  max-height: 620px;
  width: auto;
  display: block;
  box-shadow: 0 16px 36px rgba(37, 60, 127, 0.12);
  transition: transform 0.4s ease;
}

.det-foto button:hover img {
  transform: scale(1.015);
}

.det-foto button:focus-visible {
  outline: 3px solid var(--psv-celeste);
  outline-offset: 2px;
}

.det-foto figcaption {
  margin-top: 12px;
  padding-left: 14px;
  font-size: 13px;
  color: var(--psv-gris);
  border-left: 3px solid var(--psv-celeste-claro);
}

/* Visor de fotos (pantalla completa) */
.det-visor {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: grid;
  place-items: center;
  padding: 60px 80px;
  background: rgba(10, 14, 28, 0.92);
}

.det-visor img {
  max-width: 100%;
  max-height: calc(100vh - 120px);
  object-fit: contain;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
}

.det-visor-btn {
  position: absolute;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  color: #fff;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  cursor: pointer;
  font-size: 26px;
  line-height: 1;
}

.det-visor-btn:hover {
  background: rgba(255, 255, 255, 0.22);
}

.det-visor-cerrar { top: 20px; right: 20px; }
.det-visor-ant { left: 20px; top: 50%; transform: translateY(-50%); }
.det-visor-sig { right: 20px; top: 50%; transform: translateY(-50%); }

.det-visor-num {
  position: absolute;
  bottom: 22px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
}

/* ---------- Relacionadas ---------- */
.det-relacionadas {
  margin-top: 96px;
  padding-top: 64px;
  border-top: 1px solid var(--psv-borde);
}

.det-relacionadas-cabecera {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.det-relacionadas h2 {
  margin: 0;
  font-family: var(--psv-fuente);
  font-weight: 800;
  font-size: 24px;
  color: var(--psv-azul);
}

.det-relacionadas-cabecera a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--psv-azul);
  text-decoration: none;
}

.det-relacionadas-cabecera a:hover {
  color: var(--psv-celeste);
}

.det-rel-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;
}

.det-rel {
  position: relative;
  background: #fff;
  border: 1px solid var(--psv-borde);
  transition: box-shadow 0.25s, transform 0.25s;
}

.det-rel:hover {
  box-shadow: 0 20px 40px rgba(37, 60, 127, 0.1);
  transform: translateY(-3px);
}

.det-rel-foto {
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: linear-gradient(160deg, var(--psv-celeste-claro), var(--psv-celeste));
}

.det-rel-foto img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.det-rel-texto {
  padding: 22px 24px 26px;
}

.det-rel-texto time {
  display: block;
  margin-bottom: 8px;
  font-size: 12px;
  font-weight: 600;
  color: var(--psv-celeste);
}

.det-rel h3 {
  margin: 0;
  font-family: var(--psv-fuente);
  font-weight: 700;
  font-size: 16px;
  line-height: 1.4;
}

.det-rel h3 a {
  color: var(--psv-azul);
  text-decoration: none;
}

.det-rel h3 a::after {
  content: "";
  position: absolute;
  inset: 0;
}

/* ---------- No encontrada ---------- */
.det-vacio {
  padding: 120px 0;
  text-align: center;
}

.det-vacio h1 {
  margin: 0 0 12px;
  font-family: var(--psv-fuente);
  font-weight: 800;
  font-size: 30px;
  color: var(--psv-azul);
}

.det-vacio p {
  margin: 0 0 28px;
  color: var(--psv-texto);
}

.det-vacio a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 14px 26px;
  font-weight: 600;
  color: #fff;
  background: var(--psv-azul);
  text-decoration: none;
  transition: background 0.2s;
}

.det-vacio a:hover {
  background: var(--psv-celeste);
}

@media (prefers-reduced-motion: reduce) {
  .det-foto img,
  .det-rel {
    transition: none;
  }
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .det-hero {
    padding-bottom: 120px;
  }

  .det-portada {
    margin-top: -90px;
    aspect-ratio: 16 / 10;
  }

  .det-cuerpo {
    grid-template-columns: 1fr;
    gap: 40px;
    margin-top: 48px;
  }

  .det-lateral {
    position: static;
    order: 2;
  }

  .det-compartir {
    grid-template-columns: repeat(2, 1fr);
  }

  .det-rel-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .det-visor {
    padding: 60px 16px 90px;
  }

  .det-visor-ant,
  .det-visor-sig {
    top: auto;
    bottom: 16px;
    transform: none;
  }
}

@media (max-width: 600px) {
  .det-rel-grid {
    grid-template-columns: 1fr;
  }

  .det-entrada {
    font-size: 16px;
  }

  .det-foto button {
    padding: 12px;
  }
}
`;

/* ------------------------------------------------------------------ */
/* PÁGINA                                                              */
/* ------------------------------------------------------------------ */
function PublicacionDetallePage() {
  const { slug } = useParams();
  const p = PUBLICACIONES.find((x) => x.slug === slug);

  const bloques: Bloque[] = p ? p.contenido ?? [{ texto: resumen(p) }] : [];
  const fotos = bloques.filter(esFoto);

  const [foto, setFoto] = useState<number | null>(null);
  const [copiado, setCopiado] = useState(false);

  // Al entrar a una publicación, subir al inicio
  useEffect(() => {
    window.scrollTo(0, 0);
    setFoto(null);
  }, [slug]);

  // Teclado en el visor: Esc, ← y →
  useEffect(() => {
    if (foto === null || !fotos.length) return;
    const total = fotos.length;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFoto(null);
      if (e.key === "ArrowRight") setFoto((i) => (i === null ? i : (i + 1) % total));
      if (e.key === "ArrowLeft") setFoto((i) => (i === null ? i : (i - 1 + total) % total));
    };
    window.addEventListener("keydown", tecla);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", tecla);
      document.body.style.overflow = "";
    };
  }, [foto, fotos.length]);

  if (!p) {
    return (
      <main className="det-page">
        <style>{ESTILOS}</style>
        <div className="det-container det-vacio">
          <h1>{t.noEncontrada}</h1>
          <p>{t.noEncontradaTexto}</p>
          <Link to={RUTA_LISTA}>
            <Svg d={FLECHA_IZQ} />
            {t.volver}
          </Link>
        </div>
      </main>
    );
  }

  const url = window.location.href;
  const urlCod = encodeURIComponent(url);
  const tituloCod = encodeURIComponent(titulo(p));

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    } catch {
      /* el navegador no permitió copiar */
    }
  };

  // Primero las de la misma categoría, luego las más recientes
  const relacionadas = PUBLICACIONES.filter((x) => x.slug !== p.slug)
    .sort((a, b) => {
      const mismaA = a.categoria === p.categoria ? 1 : 0;
      const mismaB = b.categoria === p.categoria ? 1 : 0;
      return mismaB - mismaA || b.fecha.localeCompare(a.fecha);
    })
    .slice(0, 3);

  const fotoActual = foto !== null ? fotos[foto] : null;

  return (
    <main className="det-page">
      <style>{ESTILOS}</style>

      {/* ============ ENCABEZADO ============ */}
      <section className="det-hero">
        <div className="det-container">
          <nav className="det-migas" aria-label="Breadcrumb">
            <Link to="/">{t.inicio}</Link>
            <span aria-hidden="true">/</span>
            <Link to={RUTA_LISTA}>{t.publicaciones}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{titulo(p)}</span>
          </nav>

          <header className="det-cabecera">
            <div className="det-meta">
              <span className="det-etiqueta">
                <Icono id={p.categoria} />
                {nombreCategoria(p.categoria)}
              </span>
              <time className="det-fecha" dateTime={p.fecha}>
                {formatoFecha(p.fecha)}
              </time>
            </div>
            <h1>{titulo(p)}</h1>
            <p className="det-entrada">{resumen(p)}</p>
          </header>
        </div>
      </section>

      <div className="det-container">
        {/* ============ PORTADA ============ */}
        <figure className="det-portada">
          <img src={p.imagen} alt={titulo(p)} onError={ocultarSiFalla} />
        </figure>

        {/* ============ CUERPO ============ */}
        <div className="det-cuerpo">
          <aside className="det-lateral">
            <span className="det-lateral-titulo">{t.compartir}</span>
            <ul className="det-compartir">
              <li>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${urlCod}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                  <Svg d={EXTERNO} />
                </a>
              </li>
              <li>
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${urlCod}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Facebook
                  <Svg d={EXTERNO} />
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/?text=${tituloCod}%20${urlCod}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                  <Svg d={EXTERNO} />
                </a>
              </li>
              <li>
                <button type="button" onClick={copiar} aria-live="polite">
                  {copiado ? t.copiado : t.copiar}
                  <Svg d={ENLACE} />
                </button>
              </li>
            </ul>

            <Link to={RUTA_LISTA} className="det-volver">
              <Svg d={FLECHA_IZQ} />
              {t.volver}
            </Link>
          </aside>

          <article className="det-texto">
            {bloques.map((b, i) => {
              if (esFoto(b)) {
                const n = fotos.indexOf(b);
                const pie = EN && b.pieEn ? b.pieEn : b.pie;
                return (
                  <figure className="det-foto" key={i}>
                    <button type="button" onClick={() => setFoto(n)} aria-label={t.ampliar}>
                      <img src={b.foto} alt={pie ?? ""} loading="lazy" onError={ocultarSiFalla} />
                    </button>
                    {pie && <figcaption>{pie}</figcaption>}
                  </figure>
                );
              }
              return <p key={i}>{EN && b.textoEn ? b.textoEn : b.texto}</p>;
            })}
          </article>
        </div>

        {/* ============ MÁS PUBLICACIONES ============ */}
        {relacionadas.length > 0 && (
          <section className="det-relacionadas">
            <div className="det-relacionadas-cabecera">
              <h2>{t.mas}</h2>
              <Link to={RUTA_LISTA}>
                {t.verTodas}
                <Svg d={FLECHA} />
              </Link>
            </div>
            <div className="det-rel-grid">
              {relacionadas.map((r) => (
                <article className="det-rel" key={r.slug}>
                  <div className="det-rel-foto">
                    <img src={r.imagen} alt="" loading="lazy" onError={ocultarSiFalla} />
                  </div>
                  <div className="det-rel-texto">
                    <time dateTime={r.fecha}>{formatoFecha(r.fecha)}</time>
                    <h3>
                      <Link to={`${RUTA_LISTA}/${r.slug}`}>{titulo(r)}</Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ============ VISOR DE FOTOS ============ */}
      {fotoActual && foto !== null && (
        <div
          className="det-visor"
          role="dialog"
          aria-modal="true"
          onClick={() => setFoto(null)}
        >
          <img
            src={fotoActual.foto}
            alt={(EN && fotoActual.pieEn ? fotoActual.pieEn : fotoActual.pie) ?? ""}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="det-visor-btn det-visor-cerrar"
            onClick={() => setFoto(null)}
            aria-label={t.cerrar}
          >
            ×
          </button>
          {fotos.length > 1 && (
            <>
              <button
                type="button"
                className="det-visor-btn det-visor-ant"
                onClick={(e) => {
                  e.stopPropagation();
                  setFoto((foto - 1 + fotos.length) % fotos.length);
                }}
                aria-label={t.anterior}
              >
                ‹
              </button>
              <button
                type="button"
                className="det-visor-btn det-visor-sig"
                onClick={(e) => {
                  e.stopPropagation();
                  setFoto((foto + 1) % fotos.length);
                }}
                aria-label={t.siguiente}
              >
                ›
              </button>
              <span className="det-visor-num">
                {foto + 1} / {fotos.length}
              </span>
            </>
          )}
        </div>
      )}
    </main>
  );
}

export default PublicacionDetallePage;