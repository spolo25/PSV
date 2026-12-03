import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { idiomaActual } from "../components/SelectorIdioma";

const EN = idiomaActual() === "en";

/* 👉 Datos de contacto */
const CONTACTO = {
  telefono: "(01) 372 1145",
  telefonoLink: "+5113721145",
  correo: "obras@psv.com.pe",
  direccion1: "Av. Del Pinar 180,",
  direccion2: "Santiago de Surco",
  mapa: "https://www.google.com/maps/search/?api=1&query=Av.+del+Pinar+180+Chacarilla+del+Estanque+Santiago+de+Surco+Lima",
};

/* 👉 Certificados ISO (PDF en public/certificaciones/) */
const CERTIFICACIONES = [
  {
    norma: "ISO 9001",
    es: "Gestión de calidad",
    en: "Quality management",
    pdf: "/certificaciones/iso-9001.pdf",
  },
  {
    norma: "ISO 14001",
    es: "Gestión ambiental",
    en: "Environmental management",
    pdf: "/certificaciones/iso-14001.pdf",
  },
  {
    norma: "ISO 45001",
    es: "Seguridad y salud en el trabajo",
    en: "Occupational health & safety",
    pdf: "/certificaciones/iso-45001.pdf",
  },
];

/* 👉 Redes sociales */
const redes = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/psv-pilotes-peru/posts/",
    icon: (
      <path d="M6.5 8.5h-4V21h4V8.5ZM4.5 2.8a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6ZM21.5 13.8c0-3.4-1.8-5.6-4.8-5.6-1.6 0-2.7.8-3.2 1.6V8.5h-4V21h4v-6.6c0-1.6.8-2.6 2.1-2.6 1.3 0 1.9.9 1.9 2.6V21h4v-7.2Z" />
    ),
  },
];

const t = EN
  ? {
      descripcion: "Specialized engineering and construction in deep foundations.",
      enlaces: "Links",
      contacto: "Contact us",
      certificaciones: "Certifications",
      verCertificado: "View certificate",
      ver: "View",
      siguenos: "Follow us",
      derechos: "PSV. All rights reserved.",
      privacidad: "Privacy Policy",
      terminos: "Terms and Conditions",
      arriba: "Back to top",
      links: [
        { label: "Home", to: "/" },
        { label: "About us", to: "/nosotros" },
        { label: "Solutions", to: "/soluciones" },
        { label: "Projects", to: "/proyectos" },
        { label: "Publications", to: "/publicaciones" },
        { label: "Contact us", to: "/contactanos" },
                { label: "Ethics Line", to: "/linea-etica" },
      ],
    }
  : {
      descripcion: "Ingeniería y construcción especializada en cimentaciones profundas.",
      enlaces: "Enlaces",
      contacto: "Contáctanos",
      certificaciones: "Certificaciones",
      verCertificado: "Ver certificado",
      ver: "Ver",
      siguenos: "Síguenos",
      derechos: "PSV. Todos los derechos reservados.",
      privacidad: "Política de Privacidad",
      terminos: "Términos y Condiciones",
      arriba: "Volver arriba",
      links: [
        { label: "Inicio", to: "/" },
        { label: "Nosotros", to: "/nosotros" },
        { label: "Soluciones", to: "/soluciones" },
        { label: "Proyectos", to: "/proyectos" },
        { label: "Publicaciones", to: "/publicaciones" },
        { label: "Contáctanos", to: "/contactanos" },
                { label: "Línea Ética", to: "/linea-etica" },
      ],
    };

/* ------------------------------------------------------------------ */
/* Vista previa: dibuja la primera página del PDF                      */
/* Solo se carga cuando el footer está por aparecer en pantalla        */
/* ------------------------------------------------------------------ */
function MiniaturaPdf({ src }: { src: string }) {
  const contenedorRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [visible, setVisible] = useState(false);
  const [estado, setEstado] = useState<"cargando" | "listo" | "error">("cargando");

  // Esperar a que el footer esté cerca de la pantalla
  useEffect(() => {
    const nodo = contenedorRef.current;
    if (!nodo) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(nodo);
    return () => observer.disconnect();
  }, []);

  // Dibujar la página 1
  useEffect(() => {
    if (!visible) return;
    let cancelado = false;

    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
        pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

        const pdf = await pdfjs.getDocument(src).promise;
        const pagina = await pdf.getPage(1);
        const canvas = canvasRef.current;
        const contexto = canvas?.getContext("2d");
        if (!canvas || !contexto || cancelado) return;

        const base = pagina.getViewport({ scale: 1 });
        const escala = (220 / base.width) * Math.min(window.devicePixelRatio || 1, 2);
        const viewport = pagina.getViewport({ scale: escala });
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await pagina.render({ canvasContext: contexto, viewport }).promise;
        if (!cancelado) setEstado("listo");
      } catch {
        if (!cancelado) setEstado("error");
      }
    })();

    return () => {
      cancelado = true;
    };
  }, [visible, src]);

  return (
    <span ref={contenedorRef} className={`footer-cert-preview is-${estado}`}>
      <canvas ref={canvasRef} aria-hidden="true" />
      {estado !== "listo" && (
        <svg className="footer-cert-respaldo" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 2h9l5 5v15H6Z" />
          <path d="M14 2v6h6M9 13h8M9 17h6" />
        </svg>
      )}
    </span>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{estilos}</style>

      <footer className="footer" translate="no">
        <div className="footer-container">
          {/* MARCA */}
          <div className="footer-marca">
            <Link to="/" className="footer-logo-link" aria-label="PSV">
              <img src="/psvlogo.png" alt="PSV Constructores" className="footer-logo" />
            </Link>
            <p className="footer-descripcion">{t.descripcion}</p>

            <div className="footer-redes">
              <span>{t.siguenos}</span>
              <div className="footer-redes-iconos">
                {redes.map((red) => (
                  <a
                    key={red.label}
                    href={red.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={red.label}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {red.icon}
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ENLACES */}
          <nav className="footer-columna" aria-label={t.enlaces}>
            <h3>{t.enlaces}</h3>
            <ul>
              {t.links.map((enlace) => (
                <li key={enlace.to}>
                  <Link to={enlace.to}>{enlace.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACTO */}
          <div className="footer-columna">
            <h3>{t.contacto}</h3>
            <ul className="footer-contacto">
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
                </svg>
                <a href={`tel:${CONTACTO.telefonoLink}`}>{CONTACTO.telefono}</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 5h18v14H3V5Zm2 2v.4l7 4.6 7-4.6V7H5Zm14 2.8-7 4.6-7-4.6V17h14V9.8Z" />
                </svg>
                <a href={`mailto:${CONTACTO.correo}`}>{CONTACTO.correo}</a>
              </li>
              <li>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                </svg>
                <a href={CONTACTO.mapa} target="_blank" rel="noopener noreferrer">
                  {CONTACTO.direccion1}
                  <br />
                  {CONTACTO.direccion2}
                </a>
              </li>
            </ul>
          </div>

          {/* CERTIFICACIONES: vista previa + nombre */}
          <div className="footer-columna">
            <h3>{t.certificaciones}</h3>
            <ul className="footer-certificaciones">
              {CERTIFICACIONES.map((c) => (
                <li key={c.norma}>
                  <a
                    href={c.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-cert"
                    aria-label={`${t.verCertificado} ${c.norma}: ${EN ? c.en : c.es}`}
                  >
                    <span className="footer-cert-marco">
                      <MiniaturaPdf src={c.pdf} />
                      <span className="footer-cert-ver" aria-hidden="true">
                        {t.ver}
                      </span>
                    </span>
                    <strong className="footer-cert-norma">{c.norma}</strong>
                    <span className="footer-cert-desc">{EN ? c.en : c.es}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* BARRA INFERIOR */}
        <div className="footer-bottom">
          <div className="footer-bottom-inner">
            <p>
              © {year} {t.derechos}
            </p>

            <div className="footer-bottom-derecha">
              <nav className="footer-legal" aria-label="Legal">
                <Link to="/politica-de-privacidad">{t.privacidad}</Link>
                <Link to="/terminos-y-condiciones">{t.terminos}</Link>
              </nav>

              <button
                type="button"
                className="footer-arriba"
                onClick={volverArriba}
                aria-label={t.arriba}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 15l6-6 6 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

/* ================================================================== */
/* ESTILOS — Paleta oficial PSV                                        */
/* #C0D3E9 #4F8CB9 #354080 #253C7F #777776 #F4F4F4                     */
/* ================================================================== */
const estilos = `
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap");

.footer {
  --ft-azul: #253C7F;
  --ft-azul-medio: #354080;
  --ft-celeste: #4F8CB9;
  --ft-celeste-claro: #C0D3E9;
  --ft-gris-claro: #F4F4F4;
  --ft-display: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  --ft-body: "Barlow", "Helvetica Neue", Arial, sans-serif;

  background: var(--ft-azul);
  color: #FFFFFF;
  font-family: var(--ft-body);
}

.footer *,
.footer *::before,
.footer *::after {
  box-sizing: border-box;
}

.footer a {
  color: #FFFFFF;
  text-decoration: none;
  transition: color 160ms ease;
}

.footer a:hover {
  color: var(--ft-celeste-claro);
}

.footer :focus-visible {
  outline: 2px solid var(--ft-celeste-claro);
  outline-offset: 3px;
}

/* ---------- Fila superior: 4 columnas ---------- */
.footer-container {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.7fr) minmax(0, 1fr) minmax(0, 1.5fr);
  gap: clamp(32px, 4vw, 64px);
  max-width: 1400px;
  margin: 0 auto;
  padding: clamp(48px, 6vw, 72px) clamp(20px, 5vw, 56px) clamp(36px, 4vw, 48px);
}

/* ---------- Marca ---------- */
.footer-logo-link {
  display: inline-block;
}

.footer-logo {
  display: block;
  height: 44px;
  width: auto;
  max-width: 200px;
}

.footer-descripcion {
  max-width: 34ch;
  margin: 18px 0 24px;
  font-weight: 500;
  line-height: 1.6;
  color: #FFFFFF;
}

.footer-redes {
  display: flex;
  align-items: center;
  gap: 14px;
}

.footer-redes > span {
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--ft-celeste-claro);
}

.footer-redes-iconos {
  display: flex;
  gap: 10px;
}

.footer-redes-iconos a {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1.5px solid rgba(192, 211, 233, 0.4);
  border-radius: 50%;
  color: #FFFFFF;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.footer-redes-iconos a:hover {
  border-color: var(--ft-celeste);
  background: var(--ft-celeste);
  color: #FFFFFF;
}

.footer-redes-iconos svg {
  width: 18px;
  height: 18px;
  fill: currentColor;
}

/* ---------- Columnas ---------- */
.footer-columna h3 {
  margin: 0 0 20px;
  font-family: var(--ft-body);
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #FFFFFF;
}

.footer-columna ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-columna li a {
  font-weight: 500;
}

/* Contacto */
.footer-contacto li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  line-height: 1.5;
}

.footer-contacto svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 3px;
  fill: var(--ft-celeste-claro);
}

/* ---------- Certificaciones: vista previa + nombre ---------- */
.footer-columna .footer-certificaciones {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}

.footer .footer-cert {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

/* Marco blanco de la vista previa */
.footer-cert-marco {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  margin-bottom: 10px;
  padding: 6px;
  border-radius: 8px;
  background: #FFFFFF;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  transition: transform 220ms ease, box-shadow 220ms ease;
}

.footer .footer-cert:hover .footer-cert-marco {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(0, 0, 0, 0.32);
}

.footer-cert-preview {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: var(--ft-gris-claro);
  border-radius: 4px;
  overflow: hidden;
}

.footer-cert-preview canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  opacity: 0;
  transition: opacity 300ms ease;
}

.footer-cert-preview.is-listo {
  background: #FFFFFF;
}

.footer-cert-preview.is-listo canvas {
  opacity: 1;
}

/* Ícono mientras carga o si el PDF no se encuentra */
.footer-cert-respaldo {
  position: absolute;
  width: 32px;
  height: 32px;
  fill: none;
  stroke: var(--ft-celeste);
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.footer-cert-preview.is-cargando .footer-cert-respaldo {
  animation: footer-pulso 1.2s ease-in-out infinite;
}

@keyframes footer-pulso {
  50% { opacity: 0.4; }
}

/* Etiqueta "Ver" al pasar el mouse */
.footer-cert-ver {
  position: absolute;
  inset: 6px;
  display: grid;
  place-items: center;
  border-radius: 4px;
  background: rgba(37, 60, 127, 0.75);
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #FFFFFF;
  opacity: 0;
  transition: opacity 200ms ease;
}

.footer .footer-cert:hover .footer-cert-ver,
.footer .footer-cert:focus-visible .footer-cert-ver {
  opacity: 1;
}

/* Nombre debajo */
.footer-cert-norma {
  font-family: var(--ft-display);
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: 0.02em;
  line-height: 1.1;
  color: #FFFFFF;
}

.footer-cert-desc {
  margin-top: 2px;
  font-size: 0.78rem;
  font-weight: 500;
  line-height: 1.3;
  color: var(--ft-celeste-claro);
}

/* Centrar el título "Certificaciones" */
.footer-container > .footer-columna:last-child h3 {
  text-align: center;
}

.footer-bottom-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 32px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 22px clamp(20px, 5vw, 56px);
  font-size: 0.95rem;
}

.footer-bottom-inner p {
  margin: 0;
  font-weight: 500;
}

.footer-bottom-derecha {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px 40px;
}

.footer-legal {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 40px;
}

.footer-legal a {
  font-weight: 500;
}

.footer-arriba {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 1.5px solid rgba(192, 211, 233, 0.4);
  border-radius: 50%;
  background: none;
  color: #FFFFFF;
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.footer-arriba:hover {
  border-color: var(--ft-celeste);
  background: var(--ft-celeste);
}

.footer-arriba svg {
  width: 18px;
  height: 18px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* ---------- Responsive ---------- */
@media (max-width: 1000px) {
  .footer-container {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .footer-container {
    grid-template-columns: 1fr;
  }

  .footer-bottom-inner,
  .footer-bottom-derecha {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-legal {
    gap: 10px 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .footer-cert-marco,
  .footer-cert-preview canvas {
    transition: none;
  }

  .footer-cert-preview.is-cargando .footer-cert-respaldo {
    animation: none;
  }
}
`;

export default Footer;