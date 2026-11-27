import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { publicaciones, formatearFecha, nombreCategoria } from "./publicaciones";
import { idiomaActual } from "../components/SelectorIdioma";
import "./ProjectsPages.css";
import "./Publicaciones.css";

const EN = idiomaActual() === "en";

const t = EN
  ? {
      inicio: "Home",
      publicaciones: "Publications",
      volver: "Back to publications",
      noExiste: "This publication doesn't exist or was removed.",
      compartir: "Share",
      copiado: "Link copied",
      otras: "More publications",
    }
  : {
      inicio: "Inicio",
      publicaciones: "Publicaciones",
      volver: "Volver a publicaciones",
      noExiste: "Esta publicación no existe o fue retirada.",
      compartir: "Comparte",
      copiado: "Enlace copiado",
      otras: "Más publicaciones",
    };

function PublicacionDetalle() {
  const { slug } = useParams();
  const [copiado, setCopiado] = useState(false);
  const pub = publicaciones.find((p) => p.slug === slug);

  if (!pub) {
    return (
      <main className="portfolio-page" translate="no">
        <section className="portfolio-list">
          <div className="portfolio-container">
            <div className="portfolio-vacio">
              <p>{t.noExiste}</p>
              <Link to="/publicaciones" className="pub-boton">
                {t.volver}
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  const texto = EN ? pub.en : pub.es;

  const otras = publicaciones
    .filter((p) => p.slug !== pub.slug)
    .sort((a, b) => b.fecha.localeCompare(a.fecha))
    .slice(0, 3);

  const compartir = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: texto.titulo, url });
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
    <main className="portfolio-page" translate="no">
      {/* Encabezado de la noticia */}
      <section className="portfolio-hero pub-detalle-hero">
        <div className="portfolio-container">
          <div className="portfolio-hero-top">
            <nav className="portfolio-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">{t.inicio}</Link>
              <span className="portfolio-breadcrumb-sep" aria-hidden="true">›</span>
              <Link to="/publicaciones">{t.publicaciones}</Link>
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

          <div className="pub-detalle-meta">
            <span className="pub-chip">{nombreCategoria(pub.categoria)}</span>
            <time dateTime={pub.fecha}>{formatearFecha(pub.fecha)}</time>
          </div>

          <h1 className="pub-detalle-titulo">{texto.titulo}</h1>
        </div>
      </section>

      {/* Foto + texto */}
      <article className="pub-detalle">
        <div className="portfolio-container">
          <img className="pub-detalle-imagen" src={pub.imagen} alt="" />

          <div className="pub-detalle-cuerpo">
            {texto.contenido.map((parrafo, i) => (
              <p key={i}>{parrafo}</p>
            ))}

            <Link to="/publicaciones" className="portfolio-read-more pub-volver">
              <span aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M19 12H5M11 6l-6 6 6 6" />
                </svg>
              </span>
              {t.volver}
            </Link>
          </div>
        </div>
      </article>

      {/* Otras publicaciones */}
      {otras.length > 0 && (
        <section className="pub-otras">
          <div className="portfolio-container">
            <h2>{t.otras}</h2>
            <div className="portfolio-grid">
              {otras.map((p) => {
                const tx = EN ? p.en : p.es;
                return (
                  <article className="portfolio-card" key={p.slug}>
                    <Link to={`/publicaciones/${p.slug}`} className="portfolio-card-image">
                      <img src={p.imagen} alt="" loading="lazy" />
                    </Link>
                    <div className="portfolio-card-content">
                      <time className="pub-fecha" dateTime={p.fecha}>
                        {formatearFecha(p.fecha)}
                      </time>
                      <h3>
                        <Link to={`/publicaciones/${p.slug}`}>{tx.titulo}</Link>
                      </h3>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

export default PublicacionDetalle;