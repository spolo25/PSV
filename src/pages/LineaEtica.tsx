import { useState } from "react";
import { Link } from "react-router-dom";
import { idiomaActual } from "../components/SelectorIdioma";
import "./LineaEtica.css";

const EN = idiomaActual() === "en";

// Link de tu formulario de Microsoft Forms
const FORM_URL =
  "https://forms.cloud.microsoft/pages/responsepage.aspx?id=MhhzmNpARkWSA_aDkIAAUfiQNFXgvktGg_xBvuxTjv9UQ1UwSEIySUlXRFUyQkg4SUxJV1BQSlFOQi4u";

// Versión para mostrarlo dentro de la página
const FORM_EMBED_URL = `${FORM_URL}&embed=true`;

// 👉 Correo alternativo de la Línea Ética
const CORREO_ETICA = "sgi@psv.com.pe";

/* ------------------------------------------------------------------ */
/* Textos                                                              */
/* ------------------------------------------------------------------ */
const t = EN
  ? {
      inicio: "Home",
      titulo: "Ethics Line",
      intro:
        "A safe and confidential channel to report conduct that goes against our values, our Code of Ethics or the law.",
      reportar: "Make a report",
      escribir: "Write to us",
      sellos: ["Confidential", "Anonymous if you wish", "No retaliation"],
      principios: [
        {
          titulo: "Confidentiality",
          texto:
            "The information you share is handled with discretion and is known only to the people responsible for handling the report.",
        },
        {
          titulo: "Optional anonymity",
          texto:
            "You can report without giving your name. If you choose to identify yourself, we can contact you to gather more information.",
        },
        {
          titulo: "No retaliation",
          texto: "No one who reports in good faith will be sanctioned or harmed for doing so.",
        },
      ],
      kickerTipos: "What can you report?",
      tituloTipos: "Situations that affect the integrity of our company",
      tipos: [
        "Corruption or bribery",
        "Fraud or theft",
        "Conflict of interest",
        "Workplace or sexual harassment",
        "Discrimination",
        "Breach of occupational health and safety",
        "Environmental damage",
        "Misuse of information",
      ],
      kickerPasos: "How do we handle your report?",
      tituloPasos: "Your report, step by step",
      pasos: [
        {
          titulo: "Receipt",
          texto: "Your report reaches the Ethics Line officer confidentially.",
        },
        {
          titulo: "Assessment",
          texto: "The information is reviewed to decide whether an investigation is needed.",
        },
        {
          titulo: "Investigation",
          texto: "The facts are analyzed objectively, discreetly and with respect for everyone involved.",
        },
        {
          titulo: "Closure",
          texto: "The appropriate measures are taken and the outcome is recorded.",
        },
      ],
      kickerForm: "Make your report",
      tituloForm: "Tell us what happened",
      textoForm:
        "The more details you share (what happened, when, where and who was involved), the better we can handle your report.",
      cargando: "Loading form…",
      tituloIframe: "PSV Constructores Ethics Line form",
      noVes: "Can't see the form?",
      abrir: "Open it in a new tab",
      tambien: "You can also write to",
    }
  : {
      inicio: "Inicio",
      titulo: "Línea Ética",
      intro:
        "Un canal seguro y confidencial para reportar conductas que vayan en contra de nuestros valores, nuestro Código de Ética o la ley.",
      reportar: "Hacer un reporte",
      escribir: "Escríbenos",
      sellos: ["Confidencial", "Anónimo si lo prefieres", "Sin represalias"],
      principios: [
        {
          titulo: "Confidencialidad",
          texto:
            "La información que compartas se maneja con reserva y solo la conocen las personas responsables de atender el reporte.",
        },
        {
          titulo: "Anonimato opcional",
          texto:
            "Puedes reportar sin dar tu nombre. Si decides identificarte, podremos contactarte para ampliar la información.",
        },
        {
          titulo: "Sin represalias",
          texto: "Nadie que reporte de buena fe será sancionado ni perjudicado por haberlo hecho.",
        },
      ],
      kickerTipos: "¿Qué puedes reportar?",
      tituloTipos: "Situaciones que afectan la integridad de nuestra empresa",
      tipos: [
        "Corrupción o soborno",
        "Fraude o robo",
        "Conflicto de intereses",
        "Acoso laboral o sexual",
        "Discriminación",
        "Incumplimiento de seguridad y salud en el trabajo",
        "Daño al medio ambiente",
        "Uso indebido de información",
      ],
      kickerPasos: "¿Cómo atendemos tu reporte?",
      tituloPasos: "Tu reporte, paso a paso",
      pasos: [
        {
          titulo: "Recepción",
          texto: "Tu reporte llega de forma confidencial al responsable de la Línea Ética.",
        },
        {
          titulo: "Evaluación",
          texto: "Se revisa la información para determinar si corresponde iniciar una investigación.",
        },
        {
          titulo: "Investigación",
          texto: "Se analizan los hechos con objetividad, reserva y respeto a todas las partes.",
        },
        {
          titulo: "Cierre",
          texto: "Se adoptan las medidas que correspondan y se registra el resultado.",
        },
      ],
      kickerForm: "Haz tu reporte",
      tituloForm: "Cuéntanos qué sucedió",
      textoForm:
        "Mientras más detalles compartas (qué pasó, cuándo, dónde y quiénes participaron), mejor podremos atender tu reporte.",
      cargando: "Cargando formulario…",
      tituloIframe: "Formulario de la Línea Ética de PSV Constructores",
      noVes: "¿No ves el formulario?",
      abrir: "Ábrelo en una nueva pestaña",
      tambien: "También puedes escribirnos a",
    };

/* Íconos de las 3 tarjetas */
const iconosPrincipios = [
  <>
    <rect x="5" y="11" width="14" height="10" rx="1.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    <path d="M12 15v2" />
  </>,
  <>
    <path d="M3 3l18 18" />
    <path d="M10.6 6.1A9.8 9.8 0 0 1 12 6c5 0 9 6 9 6a17 17 0 0 1-2.6 3.2M6.5 7.6A17 17 0 0 0 3 12s4 6 9 6a9 9 0 0 0 4.1-1" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </>,
  <>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
    <path d="M8.5 12l2.5 2.5 4.5-5" />
  </>,
];

function LineaEtica() {
  const [formCargado, setFormCargado] = useState(false);

  return (
    <main className="etica-page" translate="no">
      {/* ============ ENCABEZADO ============ */}
      <section className="etica-hero">
        <div className="etica-hero-inner">
          <div className="etica-hero-texto">
            <nav className="etica-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">{t.inicio}</Link>
              <span aria-hidden="true">›</span>
              <span aria-current="page">{t.titulo}</span>
            </nav>

            <h1>{t.titulo}</h1>
            <p className="etica-hero-intro">{t.intro}</p>

            <div className="etica-hero-botones">
              <a href="#reportar" className="etica-boton etica-boton-claro">
                {t.reportar}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </a>
              <a href={`mailto:${CORREO_ETICA}`} className="etica-boton etica-boton-borde">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                {t.escribir}
              </a>
            </div>

            <ul className="etica-sellos">
              {t.sellos.map((sello) => (
                <li key={sello}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {sello}
                </li>
              ))}
            </ul>
          </div>

          {/* Escudo decorativo */}
          <div className="etica-hero-escudo" aria-hidden="true">
            <svg viewBox="0 0 200 230">
              <defs>
                <linearGradient id="etica-grad-a" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#C0D3E9" />
                  <stop offset="28.92%" stopColor="#4F8CB9" />
                  <stop offset="68.11%" stopColor="#354080" />
                  <stop offset="95.94%" stopColor="#253C7F" />
                </linearGradient>
              </defs>
              <path
                className="etica-escudo-aro"
                d="M100 8 186 40v66c0 58-37 94-86 116C51 200 14 164 14 106V40Z"
              />
              <path
                d="M100 26 170 52v54c0 48-30 78-70 96-40-18-70-48-70-96V52Z"
                fill="url(#etica-grad-a)"
              />
              <path className="etica-escudo-check" d="M68 112l22 22 44-48" />
            </svg>
          </div>
        </div>
      </section>

      {/* ============ PRINCIPIOS ============ */}
      <section className="etica-principios-seccion">
        <div className="etica-container">
          <div className="etica-principios">
            {t.principios.map((p, i) => (
              <article className="etica-principio" key={p.titulo}>
                <div className="etica-principio-top">
                  <span className="etica-icono">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      {iconosPrincipios[i]}
                    </svg>
                  </span>
                  <span className="etica-principio-num">0{i + 1}</span>
                </div>
                <h2>{p.titulo}</h2>
                <p>{p.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUÉ REPORTAR + PASOS ============ */}
      <section className="etica-seccion etica-seccion-gris">
        <div className="etica-container etica-dos-columnas">
          <div>
            <p className="etica-kicker">{t.kickerTipos}</p>
            <h2 className="etica-titulo">{t.tituloTipos}</h2>
            <ul className="etica-chips">
              {t.tipos.map((tipo) => (
                <li key={tipo}>
                  <span className="etica-chip-check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {tipo}
                </li>
              ))}
            </ul>
          </div>

          <div className="etica-pasos-caja">
            <p className="etica-kicker">{t.kickerPasos}</p>
            <h2 className="etica-titulo">{t.tituloPasos}</h2>
            <ol className="etica-pasos">
              {t.pasos.map((paso, index) => (
                <li key={paso.titulo}>
                  <span className="etica-paso-numero">{index + 1}</span>
                  <div>
                    <h3>{paso.titulo}</h3>
                    <p>{paso.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ FORMULARIO ============ */}
      <section className="etica-seccion etica-reportar" id="reportar">
        <div className="etica-container">
          <div className="etica-reportar-header">
            <p className="etica-kicker etica-kicker-centro">{t.kickerForm}</p>
            <h2 className="etica-titulo">{t.tituloForm}</h2>
            <p>{t.textoForm}</p>
          </div>

          <div className="etica-form-tarjeta">
            <div className="etica-iframe-wrap">
              {!formCargado && (
                <div className="etica-iframe-cargando" aria-hidden="true">
                  <span className="etica-spinner" />
                  <p>{t.cargando}</p>
                </div>
              )}

              <iframe
                src={FORM_EMBED_URL}
                title={t.tituloIframe}
                className="etica-iframe"
                loading="lazy"
                allowFullScreen
                onLoad={() => setFormCargado(true)}
              />
            </div>
          </div>

          <div className="etica-alternativas">
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="etica-alternativa"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
              <span>
                <small>{t.noVes}</small>
                {t.abrir}
              </span>
            </a>

            <a href={`mailto:${CORREO_ETICA}`} className="etica-alternativa">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              <span>
                <small>{t.tambien}</small>
                {CORREO_ETICA}
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default LineaEtica;