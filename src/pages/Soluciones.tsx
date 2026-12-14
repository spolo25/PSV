import { Link } from "react-router-dom";
import { soluciones } from "./SolucionesData";
import type { Solucion } from "./SolucionesData";
import { idiomaActual } from "../components/SelectorIdioma";
import "./Soluciones.css";

const EN = idiomaActual() === "en";

/* ------------------------------------------------------------------ */
/* Tipos de ensayos (cada uno abre su propia página)                   */
/* ------------------------------------------------------------------ */
const ensayos = [
  {
    id: "pit",
    slug: "pruebas-de-integridad-pit",
    imagen: "/ensayos/pit.jpg",
    norma: "ASTM D5882",
    es: {
      titulo: "Pruebas de Integridad de Pilotes",
      sigla: "PIT",
      texto:
        "Ensayo de baja deformación que, con un pequeño golpe en la cabeza del pilote, permite detectar discontinuidades o defectos a lo largo del fuste.",
    },
    en: {
      titulo: "Pile Integrity Testing",
      sigla: "PIT",
      texto:
        "A low-strain test that uses a light blow on the pile head to detect discontinuities or defects along the shaft.",
    },
  },
  {
    id: "pda",
    slug: "pruebas-de-carga-dinamica-pda",
    imagen: "/ensayos/pda.jpg",
    norma: "ASTM D4945",
    es: {
      titulo: "Pruebas de Carga Dinámica",
      sigla: "PDA",
      texto:
        "Ensayo de alta deformación que, con sensores en el pilote durante el impacto, estima su capacidad de carga y evalúa los esfuerzos del hincado.",
    },
    en: {
      titulo: "Dynamic Load Testing",
      sigla: "PDA",
      texto:
        "A high-strain test that uses sensors on the pile during impact to estimate bearing capacity and assess driving stresses.",
    },
  },
  {
    id: "estatica",
    slug: "pruebas-de-carga-estatica",
    imagen: "/ensayos/carga-estatica.jpg",
    norma: "ASTM D1143",
    es: {
      titulo: "Pruebas de Carga Estática",
      sigla: "",
      texto:
        "Se aplica carga axial de forma progresiva con gatos hidráulicos y se mide el asentamiento del pilote. Es el método de referencia para verificar su capacidad.",
    },
    en: {
      titulo: "Static Load Testing",
      sigla: "",
      texto:
        "Axial load is applied progressively with hydraulic jacks while pile settlement is measured. It is the reference method to verify capacity.",
    },
  },
];

const t = EN
  ? {
      kicker: "Our solutions",
      titulo1: "We offer specialized solutions",
      titulo2: "in deep foundations",
      ver: "View",
      verDe: "Learn more about",
      kickerEnsayos: "Quality control",
      tituloEnsayos1: "Types of",
      tituloEnsayos2: "pile tests",
      introEnsayos:
        "We verify the integrity and bearing capacity of every pile with tests carried out under international standards.",
      verMas: "Learn more",
      verMasDe: "Learn more about",
    }
  : {
      kicker: "Nuestras soluciones",
      titulo1: "Ofrecemos soluciones especializadas",
      titulo2: "en cimentación profunda",
      ver: "Ver",
      verDe: "Ver más sobre",
      kickerEnsayos: "Control de calidad",
      tituloEnsayos1: "Tipos de",
      tituloEnsayos2: "ensayos para pilotes",
      introEnsayos:
        "Verificamos la integridad y la capacidad de carga de cada pilote con ensayos realizados bajo normas internacionales.",
      verMas: "Ver más",
      verMasDe: "Ver más sobre",
    };

/* ------------------------------------------------------------------ */
/* Soluciones principales: sin ensayos (quedan 5: 3 arriba y 2 abajo)  */
/* ------------------------------------------------------------------ */
const SLUGS_OCULTOS = ["ensayos-de-pilotes", "ensayos-para-pilotes"];

const solucionesPrincipales = soluciones.filter((s: Solucion) => {
  const esEnsayo = (s as Solucion & { esEnsayo?: boolean }).esEnsayo === true;
  return !esEnsayo && !SLUGS_OCULTOS.includes(s.slug);
});

function SolucionesInicio() {
  return (
    <section className="soluciones" id="soluciones">
      <div className="soluciones-container">
        {/* ============ SOLUCIONES ============ */}
        <div className="soluciones-header" translate="no">
          <p className="soluciones-kicker">{t.kicker}</p>
          <h2>
            {t.titulo1}
            <br />
            <span>{t.titulo2}</span>
          </h2>
        </div>

        <div className="soluciones-grid">
          {solucionesPrincipales.map((item: Solucion) => (
            <article className="solucion-card" key={item.slug}>
              <Link
                to={`/soluciones/${item.slug}`}
                className="solucion-imagen"
                tabIndex={-1}
                aria-hidden="true"
              >
                <img
                  src={item.imagen}
                  alt=""
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </Link>

              <div className="solucion-contenido">
                <h3>{item.titulo}</h3>
                <Link
                  to={`/soluciones/${item.slug}`}
                  className="solucion-boton"
                  aria-label={`${t.verDe} ${item.titulo}`}
                  translate="no"
                >
                  {t.ver}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* ============ TIPOS DE ENSAYOS ============ */}
        <div className="ensayos" id="ensayos" translate="no">
          <div className="soluciones-header ensayos-header">
            <p className="soluciones-kicker">{t.kickerEnsayos}</p>
            <h2>
              {t.tituloEnsayos1} <span>{t.tituloEnsayos2}</span>
            </h2>
            <p className="ensayos-intro">{t.introEnsayos}</p>
          </div>

          <div className="soluciones-grid">
            {ensayos.map((ensayo, i) => {
              const tx = EN ? ensayo.en : ensayo.es;
              return (
                <article className="solucion-card ensayo-card" key={ensayo.id}>
                  <Link
                    to={`/soluciones/${ensayo.slug}`}
                    className="solucion-imagen ensayo-imagen"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    {/* Ícono de respaldo si no hay foto */}
                    <svg className="ensayo-respaldo" viewBox="0 0 24 24">
                      <path d="M4 20h16M6.5 20v-5M10.5 20V9M14.5 20v-7M18.5 20V5" />
                    </svg>
                    <img
                      src={ensayo.imagen}
                      alt=""
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    <span className="ensayo-numero">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>

                  <div className="solucion-contenido ensayo-contenido">
                    <span className="ensayo-norma">{ensayo.norma}</span>
                    <h3>
                      {tx.titulo}
                      {tx.sigla && <small> · {tx.sigla}</small>}
                    </h3>
                    <p className="ensayo-texto">{tx.texto}</p>
                    <Link
                      to={`/soluciones/${ensayo.slug}`}
                      className="solucion-boton"
                      aria-label={`${t.verMasDe} ${tx.titulo}`}
                    >
                      {t.verMas}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SolucionesInicio;