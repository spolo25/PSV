import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { soluciones } from "./SolucionesData";
import type { Solucion, Tecnologia } from "./SolucionesData";
import "./ObrasPorSolucion.css";

function ocultarSiFalla(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

function Tecnologias({ titulo, items }: { titulo: string; items: Tecnologia[] }) {
  const [activa, setActiva] = useState(0);
  const tec = items[activa];

  return (
    <section className="sd-tec">
      <div className="sd-container">
        <header className="sd-header-centro">
          <p className="sd-kicker">Tecnologías</p>
          <h2 className="sd-titulo">{titulo}</h2>
        </header>

        <div className="sd-tabs" role="tablist" aria-label={titulo}>
          {items.map((item, index) => (
            <button
              key={item.titulo}
              type="button"
              role="tab"
              aria-selected={index === activa}
              className={`sd-tab ${index === activa ? "is-active" : ""}`}
              onClick={() => setActiva(index)}
            >
              {item.titulo}
            </button>
          ))}
        </div>

        <div className="sd-tec-panel" key={tec.titulo} role="tabpanel">
          <div className="sd-tec-texto">
            <h3>
              {tec.titulo}
              {tec.subtitulo && <span>{tec.subtitulo}</span>}
            </h3>
            {tec.parrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {tec.imagen && (
            <div className="sd-tec-img">
              <img src={tec.imagen} alt={tec.titulo} loading="lazy" onError={ocultarSiFalla} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function ObrasPorSolucion() {
  const { slug } = useParams();
  const solucion = soluciones.find((item: Solucion) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!solucion) {
    return <Navigate to={`/soluciones/${soluciones[0].slug}`} replace />;
  }

  const foto = solucion.imagenDestacada ?? solucion.imagen;
  const otras = soluciones.filter((item) => item.slug !== solucion.slug);

  return (
    <main className="sd" key={solucion.slug}>
      {/* ============ EXPLICACIÓN ============ */}
      <section className="sd-intro">
        <div className="sd-intro-inner">
          <div className="sd-intro-texto">
            <nav className="sd-breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link to="/soluciones">Soluciones</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{solucion.titulo}</span>
            </nav>

            <p className="sd-kicker">SOLUCIONES</p>
            <h1>{solucion.titulo}</h1>

            {(solucion.parrafos ?? [solucion.descripcion]).map((p) => (
              <p className="sd-parrafo" key={p}>
                {p}
              </p>
            ))}

            <div className="sd-acciones">
              <Link to="/proyectos" className="sd-boton">
                Ver proyectos
              </Link>
              <Link to="/contactanos" className="sd-boton sd-boton-borde">
                Cotizar
              </Link>
            </div>
          </div>

          <figure className="sd-figura">
            <div className="sd-figura-img">
              <img src={foto} alt={solucion.pieDeFoto ?? solucion.titulo} onError={ocultarSiFalla} />
            </div>
            {solucion.pieDeFoto && <figcaption>{solucion.pieDeFoto}</figcaption>}
          </figure>
        </div>
      </section>

      {/* ============ APLICACIONES ============ */}
      {(solucion.aplicaciones ?? []).length > 0 && (
        <section className="sd-apps">
          <div className="sd-container sd-apps-inner">
            <h2>¿Dónde se aplica?</h2>
            <ul>
              {(solucion.aplicaciones ?? []).map((app) => (
                <li key={app}>
                  <span className="sd-apps-check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {app}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============ TECNOLOGÍAS (si tiene) ============ */}
      {solucion.tecnologias && solucion.tecnologias.length > 0 && (
        <Tecnologias
          titulo={solucion.tecnologiasTitulo ?? "Tecnologías"}
          items={solucion.tecnologias}
        />
      )}

      {/* ============ OTRAS SOLUCIONES ============ */}
      <section className="sd-otras">
        <div className="sd-container">
          <header className="sd-header-centro">
            <p className="sd-kicker">Explora</p>
            <h2 className="sd-titulo">Otras soluciones</h2>
          </header>

          <div className="sd-otras-grid">
            {otras.map((item) => (
              <Link key={item.slug} to={`/soluciones/${item.slug}`} className="sd-otra">
                <div className="sd-otra-img">
                  <img src={item.imagen} alt="" loading="lazy" onError={ocultarSiFalla} />
                </div>
                <div className="sd-otra-texto">
                  <h3>{item.titulo}</h3>
                  <p>{item.descripcion}</p>
                  <span className="sd-otra-link">Ver solución</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============ COTIZAR ============ */}
      <section className="sd-cta">
        <div className="sd-container sd-cta-inner">
          <div>
            <h2>¿Necesitas {solucion.titulo.toLowerCase()} para tu proyecto?</h2>
            <p>Cuéntanos los detalles y te ayudamos a definir la mejor solución.</p>
          </div>
          <Link to="/contactanos" className="sd-boton sd-boton-claro">
            Cotizar proyecto
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ObrasPorSolucion;