import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { projects } from "./projects";
import { idiomaActual } from "../components/SelectorIdioma";
import "./ProyectoDetalle.css";

const EN = idiomaActual() === "en";

/* Nombre bonito de cada especialidad */
const ESPECIALIDADES: Record<string, { es: string; en: string }> = {
  "pre-excavados": { es: "Pilotes pre-excavados", en: "Bored piles" },
  hincados: { es: "Pilotes hincados", en: "Driven piles" },
  portuarias: { es: "Obras portuarias", en: "Port works" },
  tablestacas: { es: "Tablestacas", en: "Sheet piles" },  micropilotes: { es: "Micropilotes", en: "Micropiles" },
  ensayos: { es: "Ensayos para pilotes", en: "Pile testing" },
};

const ENSAYOS: Record<string, { es: string; en: string; norma: string }> = {
  pit: { es: "Integridad (PIT)", en: "Integrity (PIT)", norma: "ASTM D5882" },
  pda: { es: "Carga dinámica (PDA)", en: "Dynamic load (PDA)", norma: "ASTM D4945" },
  estatica: { es: "Carga estática", en: "Static load", norma: "ASTM D1143" },
};

const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const especialidadDe = (categoria: string) => {
  const clave = Object.keys(ESPECIALIDADES).find(
    (k) =>
      k === normalizar(categoria) ||
      normalizar(ESPECIALIDADES[k].es) === normalizar(categoria)
  );
  return clave ? ESPECIALIDADES[clave][EN ? "en" : "es"] : categoria;
};

const t = EN
  ? {
      inicio: "Home",
      proyectos: "Projects",
      detalles: "Project details",
      tituloDetalles: "A solution designed for each challenge",
      alcance: "Scope of work",
      ubicacion: "Location",
      especialidad: "Specialty",
      tipoEnsayo: "Test type",
      anio: "Year",
      cotizar: "Quote a similar project",
      volver: "Back to projects",
      galeria: "Project gallery",
      galeriaTexto: "Explore the photos of this project.",
      foto: "photo",
      cerrar: "Close",
      anterior: "Previous photo",
      siguiente: "Next photo",
      otras: "Other projects of this type",
      verDetalles: "View details",
      ctaKicker: "PSV Constructores",
      ctaTitulo: "Looking for a solution for your project?",
      ctaTexto: "Our team will help you find the best deep foundation solution.",
      contacto: "Contact us",
      noExiste: "This project doesn't exist or was removed.",
    }
  : {
      inicio: "Inicio",
      proyectos: "Proyectos",
      detalles: "Detalles del proyecto",
      tituloDetalles: "Una solución diseñada para cada desafío",
      alcance: "Alcance de los trabajos",
      ubicacion: "Ubicación",
      especialidad: "Especialidad",
      tipoEnsayo: "Tipo de ensayo",
      anio: "Año de ejecución",
      cotizar: "Cotizar un proyecto similar",
      volver: "Volver a proyectos",
      galeria: "Galería del proyecto",
      galeriaTexto: "Explora las fotografías de esta obra.",
      foto: "fotografía",
      cerrar: "Cerrar",
      anterior: "Foto anterior",
      siguiente: "Foto siguiente",
      otras: "Otras obras de este tipo",
      verDetalles: "Ver detalles",
      ctaKicker: "PSV Constructores",
      ctaTitulo: "¿Buscas una solución para tu proyecto?",
      ctaTexto: "Nuestro equipo te ayuda a encontrar la mejor solución de cimentación profunda.",
      contacto: "Contáctanos",
      noExiste: "Este proyecto no existe o fue retirado.",
    };

function ProjectDetailPage() {
  const { slug } = useParams();
  const proyecto = projects.find((p) => p.slug === slug);
  const [abierta, setAbierta] = useState<number | null>(null);
  const [inicioToque, setInicioToque] = useState<number | null>(null);

  const fotos = (
    proyecto?.gallery?.length ? proyecto.gallery : proyecto ? [proyecto.cover] : []
  ).map((f) => (typeof f === "string" ? { src: f, pie: "" } : f));
  const cerrar = useCallback(() => setAbierta(null), []);
  const mover = useCallback(
    (paso: number) =>
      setAbierta((i) => (i === null ? i : (i + paso + fotos.length) % fotos.length)),
    [fotos.length]
  );

  // Teclado en el visor: Esc, ← y →
  useEffect(() => {
    if (abierta === null) return;
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") cerrar();
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    window.addEventListener("keydown", alPresionar);
    return () => {
      document.body.style.overflow = overflowAntes;
      window.removeEventListener("keydown", alPresionar);
    };
  }, [abierta, cerrar, mover]);

  // Volver arriba al cambiar de obra
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [slug]);

  if (!proyecto) {
    return (
      <main className="pd-page" translate="no">
        <div className="pd-container pd-vacio">
          <p>{t.noExiste}</p>
          <Link to="/proyectos" className="pd-boton">
            {t.volver}
          </Link>
        </div>
      </main>
    );
  }

  const especialidad = especialidadDe(proyecto.category);
  const ensayo = proyecto.ensayo ? ENSAYOS[proyecto.ensayo] : null;

  const relacionados = projects
    .filter(
      (p) =>
        p.slug !== proyecto.slug &&
        normalizar(p.category) === normalizar(proyecto.category)
    )
    .slice(0, 3);

  return (
    <main className="pd-page">
      {/* ============ PORTADA ============ */}
      <section className="pd-hero">
        <img className="pd-hero-foto" src={proyecto.cover} alt="" />
        <div className="pd-hero-capa" />

        <div className="pd-container pd-hero-contenido" translate="no">
          <nav className="pd-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{t.inicio}</Link>
            <span aria-hidden="true">›</span>
            <Link to="/proyectos">{t.proyectos}</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">{proyecto.title}</span>
          </nav>

          <div className="pd-hero-chips">
            <span className="pd-chip">{especialidad}</span>
            {ensayo && (
              <span className="pd-chip pd-chip-claro">
                {EN ? ensayo.en : ensayo.es} · {ensayo.norma}
              </span>
            )}
          </div>

          <h1>{proyecto.title}</h1>

          <p className="pd-hero-lugar">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
              <circle cx="12" cy="9.5" r="2.5" />
            </svg>
            {proyecto.location}
            <span className="pd-hero-punto" aria-hidden="true">•</span>
            {proyecto.year}
          </p>
        </div>
      </section>

      {/* ============ DESCRIPCIÓN + DATOS ============ */}
      <section className="pd-seccion">
        <div className="pd-container pd-cuerpo">
          <div className="pd-texto">
            <p className="pd-kicker" translate="no">{t.detalles}</p>
            <h2 className="pd-titulo" translate="no">{t.tituloDetalles}</h2>
            <p className="pd-descripcion">{proyecto.description}</p>

            {proyecto.services.length > 0 && (
              <>
                <h3 className="pd-subtitulo" translate="no">{t.alcance}</h3>
                <ul className="pd-servicios">
                  {proyecto.services.map((s) => (
                    <li key={s}>
                      <span className="pd-check" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                          <path d="M5 12.5l4.5 4.5L19 7.5" />
                        </svg>
                      </span>
                      {s}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <aside className="pd-ficha" translate="no">
            <dl>
              <div>
                <dt>{t.ubicacion}</dt>
                <dd>{proyecto.location}</dd>
              </div>
              <div>
                <dt>{t.especialidad}</dt>
                <dd>{especialidad}</dd>
              </div>
              {ensayo && (
                <div>
                  <dt>{t.tipoEnsayo}</dt>
                  <dd>
                    {EN ? ensayo.en : ensayo.es}
                    <small>{ensayo.norma}</small>
                  </dd>
                </div>
              )}
              <div>
                <dt>{t.anio}</dt>
                <dd>{proyecto.year}</dd>
              </div>
            </dl>

            <Link to="/contactanos" className="pd-boton pd-boton-lleno">
              {t.cotizar}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            <Link to="/proyectos" className="pd-volver">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              {t.volver}
            </Link>
          </aside>
        </div>
      </section>

      {/* ============ GALERÍA ============ */}
      {fotos.length > 0 && (
        <section className="pd-seccion pd-seccion-gris">
          <div className="pd-container">
            <p className="pd-kicker" translate="no">{t.galeria}</p>
            <h2 className="pd-titulo" translate="no">{t.galeriaTexto}</h2>

                        <ul className={`pd-galeria pd-galeria-${Math.min(fotos.length, 4)}`}>
              {fotos.map((foto, i) => (
                <li key={foto.src + i}>
                  <button
                    type="button"
                    onClick={() => setAbierta(i)}
                    aria-label={`${proyecto.title}, ${t.foto} ${i + 1} / ${fotos.length}${
                      foto.pie ? `: ${foto.pie}` : ""
                    }`}
                  >
                    <img src={foto.src} alt={foto.pie} loading="lazy" />
                    <span className="pd-galeria-zoom" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
                      </svg>
                    </span>
                    {foto.pie && <span className="pd-galeria-pie">{foto.pie}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ============ OTRAS OBRAS ============ */}
      {relacionados.length > 0 && (
        <section className="pd-seccion">
          <div className="pd-container">
            <h2 className="pd-titulo" translate="no">{t.otras}</h2>
            <div className="pd-relacionados">
              {relacionados.map((p) => (
                <Link to={`/proyectos/${p.slug}`} className="pd-rel" key={p.slug}>
                  <span className="pd-rel-foto">
                    <img src={p.cover} alt="" loading="lazy" />
                  </span>
                  <span className="pd-rel-texto">
                    <strong>{p.title}</strong>
                    <small>{p.location}</small>
                    <em translate="no">{t.verDetalles} →</em>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============ CONTACTO ============ */}
      <section className="pd-cta" translate="no">
        <div className="pd-container pd-cta-inner">
          <div>
            <p className="pd-cta-kicker">{t.ctaKicker}</p>
            <h2>{t.ctaTitulo}</h2>
            <p>{t.ctaTexto}</p>
          </div>
          <Link to="/contactanos" className="pd-boton pd-boton-blanco">
            {t.contacto}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
      </section>

      {/* ============ VISOR DE FOTOS ============ */}
      {abierta !== null && (
        <div
          className="pd-visor"
          role="dialog"
          aria-modal="true"
          aria-label={t.galeria}
          onClick={cerrar}
          onTouchStart={(e) => setInicioToque(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (inicioToque === null) return;
            const dx = e.changedTouches[0].clientX - inicioToque;
            if (Math.abs(dx) > 50) mover(dx < 0 ? 1 : -1);
            setInicioToque(null);
          }}
        >
                    <figure className="pd-visor-figura" onClick={(e) => e.stopPropagation()}>
            <img
              src={fotos[abierta].src}
              alt={fotos[abierta].pie || `${proyecto.title}, ${t.foto} ${abierta + 1}`}
            />
            {fotos[abierta].pie && <figcaption>{fotos[abierta].pie}</figcaption>}
          </figure>

          <button
            type="button"
            className="pd-visor-cerrar"
            onClick={cerrar}
            aria-label={t.cerrar}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          {fotos.length > 1 && (
            <>
              <button
                type="button"
                className="pd-visor-flecha pd-visor-prev"
                onClick={(e) => {
                  e.stopPropagation();
                  mover(-1);
                }}
                aria-label={t.anterior}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 6l-6 6 6 6" />
                </svg>
              </button>
              <button
                type="button"
                className="pd-visor-flecha pd-visor-next"
                onClick={(e) => {
                  e.stopPropagation();
                  mover(1);
                }}
                aria-label={t.siguiente}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              </button>
            </>
          )}

          <span className="pd-visor-contador" translate="no">
            {abierta + 1} / {fotos.length}
          </span>
        </div>
      )}
    </main>
  );
}

export default ProjectDetailPage;