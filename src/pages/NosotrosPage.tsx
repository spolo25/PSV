import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { idiomaActual } from "../components/SelectorIdioma";

// Idioma elegido en el selector ES | EN
const EN = idiomaActual() === "en";

/* ------------------------------------------------------------------ */
/* 👉 CONFIGURACIÓN: cambia aquí rutas y fotos                          */
/* ------------------------------------------------------------------ */

// Foto de fondo del encabezado. Si no carga, queda un fondo oscuro.
const FOTO_HERO = "/proyectos/juntos.jpg";

// Rutas de los botones (iguales a las de App.tsx)
const RUTA_SOLUCIONES = "/soluciones";
const RUTA_CONTACTO = "/contactanos";

// Fotos de los ingenieros (ponlas en public/equipo/).
// La primera es la grande. Si una foto aún no existe, se muestra una silueta.
type Ingeniero = { foto: string; nombre: string; cargo: string; cargoEn: string };

const INGENIEROS: Ingeniero[] = [
  {
    foto: "/equipo/ingeniero-1.jpg",
    nombre: "Ing. Nombre Apellido",
    cargo: "Gerente de Proyectos",
    cargoEn: "Project Manager",
  },
  {
    foto: "/equipo/ingeniero-2.jpg",
    nombre: "Ing. Nombre Apellido",
    cargo: "Jefe de Ingeniería",
    cargoEn: "Head of Engineering",
  },
  {
    foto: "/equipo/ingeniero-3.jpg",
    nombre: "Ing. Nombre Apellido",
    cargo: "Especialista en Ensayos",
    cargoEn: "Testing Specialist",
  },
];

const ESTADISTICAS = [
  { valor: 30, sufijo: "+", es: "años de experiencia", en: "years of experience" },
  { valor: 150, sufijo: "+", es: "proyectos realizados", en: "projects completed" },
  { valor: 4, sufijo: "", es: "países con presencia", en: "countries with presence" },
];

/* ---------- Textos ---------- */
const t = EN
  ? {
      inicio: "Home",
      nosotros: "About us",
      titulo: "Deep foundation specialists",
      intro:
        "We develop engineering and construction solutions with commitment, quality and a forward-looking vision for projects across Latin America.",
      btnSoluciones: "See our solutions",
      btnContacto: "Contact us",
      quienesKicker: "Who we are",
      quienesTitulo: "Engineering and experience in every project",
      quienesP1:
        "PSV Constructores is a Peruvian company specialized in deep foundation solutions, from design and engineering to execution on site.",
      quienesP2:
        "Our team of engineers and technicians knows the conditions of the Coast, Highlands and Rainforest, and works with its own equipment to reach every project, wherever it is.",
      puntos: [
        "Design and engineering of foundations",
        "Execution with our own high-capacity machinery",
        "Pile testing and quality control",
      ],
      sello1: "Certified staff",
      sello2: "PDCA · Pile testing since 2000",
    }
  : {
      inicio: "Inicio",
      nosotros: "Nosotros",
      titulo: "Especialistas en cimentación profunda",
      intro:
        "Desarrollamos soluciones de ingeniería y construcción con compromiso, calidad y visión de futuro para proyectos en Latinoamérica.",
      btnSoluciones: "Ver nuestras soluciones",
      btnContacto: "Contáctanos",
      quienesKicker: "¿Quiénes somos?",
      quienesTitulo: "Ingeniería y experiencia en cada proyecto",
      quienesP1:
        "PSV Constructores es una empresa peruana especializada en soluciones de cimentación profunda, desde la etapa de diseño e ingeniería hasta la ejecución en obra.",
      quienesP2:
        "Nuestro equipo de ingenieros y técnicos conoce las condiciones de la Costa, Sierra y Selva, y trabaja con equipos propios para llegar a cada proyecto, donde se encuentre.",
      puntos: [
        "Diseño e ingeniería de cimentaciones",
        "Ejecución con maquinaria propia de alta capacidad",
        "Ensayos de pilotes y control de calidad",
      ],
      sello1: "Staff certificado",
      sello2: "PDCA · Ensayos a pilotes desde el 2000",
    };

/* ------------------------------------------------------------------ */
/* ESTILOS — Fondo blanco · Gris #575756 · Montserrat                  */
/* ------------------------------------------------------------------ */
const ESTILOS = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap");

.nos-page {
  --psv-azul: #253c7f;
  --psv-azul-medio: #354080;
  --psv-celeste: #4f8cb9;
  --psv-celeste-claro: #c0d3e9;
  --psv-gris: #575756;
  --psv-texto: #575756;
  --psv-linea: #e3e3e3;
  --psv-fuente: "Montserrat", "Helvetica Neue", Arial, sans-serif;

  background: #ffffff;
  color: var(--psv-texto);
  font-family: var(--psv-fuente);
}

.nos-container {
  width: min(1180px, 100% - 48px);
  margin-inline: auto;
}

.nos-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--psv-celeste);
}

.nos-kicker::before {
  content: "";
  width: 32px;
  height: 2px;
  background: currentColor;
}

.nos-kicker-claro {
  color: rgba(255, 255, 255, 0.85);
}

/* ---------- Encabezado con foto ---------- */
.nos-hero {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 600px;
  color: #fff;
  background:
    linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.65) 0%,
      rgba(0, 0, 0, 0.45) 40%,
      rgba(0, 0, 0, 0.15) 75%,
      rgba(0, 0, 0, 0.1) 100%
    ),
    var(--nos-hero-foto, none) center / cover no-repeat,
    #1a1a1a;
  overflow: hidden;
}

.nos-hero::after {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: 4px;
  background: linear-gradient(90deg, var(--psv-celeste-claro), var(--psv-celeste), var(--psv-azul-medio));
}

.nos-hero-contenido {
  padding: 28px 0 56px;
  animation: nosEntrar 0.8s ease both;
}

.nos-migas {
  display: flex;
  gap: 10px;
  margin-bottom: 40px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
}

.nos-migas a {
  color: inherit;
  text-decoration: none;
}

.nos-migas a:hover {
  color: #fff;
}

.nos-migas [aria-current] {
  color: #fff;
  font-weight: 600;
}

.nos-hero h1 {
  max-width: 16ch;
  margin: 0 0 22px;
  font-family: var(--psv-fuente);
  font-size: clamp(36px, 5vw, 62px);
  line-height: 1.05;
  font-weight: 800;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.25);
}

.nos-hero-intro {
  max-width: 52ch;
  margin: 0 0 34px;
  font-size: 16px;
  line-height: 1.7;
  color: rgba(255, 255, 255, 0.9);
}

.nos-hero-botones {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.nos-btn {
  display: inline-flex;
  align-items: center;
  padding: 14px 26px;
  font-family: var(--psv-fuente);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  border: 1.5px solid #fff;
  transition: background-color 0.2s, color 0.2s, border-color 0.2s;
}

.nos-btn-solido {
  background: #fff;
  color: var(--psv-azul);
}

.nos-btn-solido:hover {
  background: var(--psv-celeste-claro);
  border-color: var(--psv-celeste-claro);
}

.nos-btn-borde {
  color: #fff;
}

.nos-btn-borde:hover {
  background: rgba(255, 255, 255, 0.12);
}

.nos-btn:focus-visible {
  outline: 3px solid var(--psv-celeste-claro);
  outline-offset: 3px;
}

/* Franja de cifras */
.nos-stats-franja {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(6px);
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}

.nos-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-block: 0;
  padding: 0;
  list-style: none;
}

.nos-stats li {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 22px 0 22px 28px;
  border-left: 1px solid rgba(255, 255, 255, 0.16);
}

.nos-stats li:first-child {
  padding-left: 0;
  border-left: 0;
}

.nos-stat-num {
  font-family: var(--psv-fuente);
  font-size: 34px;
  font-weight: 800;
  line-height: 1;
}

.nos-stat-texto {
  max-width: 12ch;
  font-size: 13px;
  line-height: 1.35;
  color: rgba(255, 255, 255, 0.8);
}

/* ---------- ¿Quiénes somos? (fondo blanco) ---------- */
.nos-quienes {
  padding: 110px 0;
  background: #ffffff;
}

.nos-quienes-grid {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 80px;
  align-items: center;
}

.nos-quienes-texto h2 {
  margin: 0 0 24px;
  font-family: var(--psv-fuente);
  font-weight: 800;
  font-size: clamp(28px, 3vw, 38px);
  line-height: 1.15;
  color: var(--psv-azul);
}

.nos-quienes-texto p {
  max-width: 56ch;
  margin: 0 0 16px;
  font-size: 15px;
  line-height: 1.8;
  color: var(--psv-texto);
}

.nos-puntos {
  display: grid;
  gap: 14px;
  margin: 30px 0 0;
  padding: 26px 0 0;
  list-style: none;
  border-top: 1px solid var(--psv-linea);
}

.nos-puntos li {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 15px;
  font-weight: 600;
  color: var(--psv-azul);
}

.nos-puntos svg {
  flex: none;
  width: 28px;
  height: 28px;
  padding: 5px;
  border-radius: 50%;
  background: rgba(192, 211, 233, 0.45);
  fill: none;
  stroke: var(--psv-celeste);
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
}

/* Mosaico de ingenieros */
.nos-equipo {
  position: relative;
  padding: 0;
  margin-bottom: 60px;
}

.nos-equipo::before {
  content: "";
  position: absolute;
  top: -18px;
  right: -18px;
  width: 62%;
  height: 70%;
  border: 2px solid var(--psv-celeste-claro);
  z-index: 0;
}

.nos-equipo-mosaico {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 12px;
  height: 520px;
}

.nos-ing {
  position: relative;
  margin: 0;
  overflow: hidden;
  background: linear-gradient(160deg, var(--psv-celeste) 0%, var(--psv-azul) 100%);
}

.nos-ing.is-grande {
  grid-row: span 2;
}

.nos-ing img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  transition: transform 0.6s ease;
}

.nos-ing:hover img {
  transform: scale(1.04);
}

.nos-ing-silueta {
  position: absolute;
  left: 50%;
  top: 42%;
  width: 38%;
  transform: translate(-50%, -50%);
  fill: none;
  stroke: rgba(255, 255, 255, 0.35);
  stroke-width: 1.2;
}

.nos-ing figcaption {
  position: absolute;
  inset: auto 0 0 0;
  display: grid;
  gap: 2px;
  padding: 40px 18px 16px;
  color: #fff;
  background: linear-gradient(0deg, rgba(20, 32, 74, 0.85), rgba(20, 32, 74, 0));
}

.nos-ing figcaption strong {
  font-size: 15px;
  line-height: 1.25;
}

.nos-ing figcaption span {
  font-size: 12px;
  color: var(--psv-celeste-claro);
}

.nos-ing:not(.is-grande) figcaption strong {
  font-size: 13px;
}

/* Tarjeta flotante (debajo del mosaico, sin tapar los nombres) */
.nos-sello {
  position: absolute;
  left: -28px;
  bottom: -60px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 22px 16px 16px;
  background: #fff;
  border: 1px solid var(--psv-linea);
  border-left: 4px solid var(--psv-celeste);
  box-shadow: 0 18px 40px rgba(37, 60, 127, 0.18);
}

.nos-sello-icono {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--psv-azul);
}

.nos-sello-icono svg {
  width: 22px;
  height: 22px;
  fill: none;
  stroke: #fff;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nos-sello strong {
  display: block;
  font-size: 14px;
  color: var(--psv-azul);
}

.nos-sello small {
  font-size: 12px;
  color: var(--psv-gris);
}

/* ---------- Animación (solo el encabezado) ---------- */
@keyframes nosEntrar {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (prefers-reduced-motion: reduce) {
  .nos-hero-contenido { animation: none; }
  .nos-ing img { transition: none; }
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .nos-hero {
    min-height: 0;
    background:
      linear-gradient(180deg, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.7)),
      var(--nos-hero-foto, none) center / cover no-repeat,
      #1a1a1a;
  }

  .nos-quienes {
    padding: 72px 0;
  }

  .nos-quienes-grid {
    grid-template-columns: 1fr;
    gap: 56px;
  }

  .nos-equipo-mosaico {
    height: 440px;
  }

  .nos-sello {
    left: 12px;
  }

  .nos-equipo::before {
    right: -8px;
    top: -10px;
  }
}

@media (max-width: 600px) {
  .nos-stats {
    grid-template-columns: 1fr;
  }

  .nos-stats li,
  .nos-stats li:first-child {
    padding: 16px 0;
    border-left: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.12);
  }

  .nos-stats li:first-child {
    border-top: 0;
  }

  .nos-equipo-mosaico {
    height: 380px;
    grid-template-columns: 1fr 1fr;
  }

  .nos-sello {
    position: relative;
    left: 0;
    bottom: auto;
    margin-top: 16px;
  }

  .nos-equipo {
    margin-bottom: 0;
  }
}
`;

/* ---------- Contador animado (arranca al aparecer en pantalla) ---------- */
function Contador({ valor, activo }: { valor: number; activo: boolean }) {
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    if (!activo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNumero(valor);
      return;
    }
    let frame = 0;
    const inicio = performance.now();
    const animar = (ahora: number) => {
      const p = Math.min((ahora - inicio) / 1100, 1);
      setNumero(Math.round((1 - Math.pow(1 - p, 3)) * valor));
      if (p < 1) frame = requestAnimationFrame(animar);
    };
    frame = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frame);
  }, [valor, activo]);

  return (
    <span className="notranslate" translate="no">
      {numero}
    </span>
  );
}

function useVisible<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo || visible) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(nodo);
    return () => obs.disconnect();
  }, [visible]);

  return { ref, visible };
}

/* ---------- Foto de ingeniero (con silueta si la foto aún no existe) ---------- */
function FotoIngeniero({ ing, grande }: { ing: Ingeniero; grande?: boolean }) {
  const [falla, setFalla] = useState(false);

  return (
    <figure className={`nos-ing ${grande ? "is-grande" : ""} ${falla ? "is-vacia" : ""}`}>
      {falla ? (
        <svg className="nos-ing-silueta" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" />
        </svg>
      ) : (
        <img src={ing.foto} alt={ing.nombre} loading="lazy" onError={() => setFalla(true)} />
      )}
      <figcaption>
        <strong>{ing.nombre}</strong>
        <span>{EN ? ing.cargoEn : ing.cargo}</span>
      </figcaption>
    </figure>
  );
}

function NosotrosPage() {
  const { ref: statsRef, visible: statsVisibles } = useVisible<HTMLUListElement>();

  return (
    <main className="nos-page">
      <style>{ESTILOS}</style>

      {/* ============ ENCABEZADO ============ */}
      <section
        className="nos-hero"
        style={{ ["--nos-hero-foto" as string]: `url("${FOTO_HERO}")` }}
      >
        <div className="nos-container nos-hero-contenido">
          <nav className="nos-migas" aria-label="Breadcrumb">
            <Link to="/">{t.inicio}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{t.nosotros}</span>
          </nav>

          <p className="nos-kicker nos-kicker-claro">{t.nosotros}</p>
          <h1>{t.titulo}</h1>
          <p className="nos-hero-intro">{t.intro}</p>

          <div className="nos-hero-botones">
            <Link to={RUTA_SOLUCIONES} className="nos-btn nos-btn-solido">
              {t.btnSoluciones}
            </Link>
            <Link to={RUTA_CONTACTO} className="nos-btn nos-btn-borde">
              {t.btnContacto}
            </Link>
          </div>
        </div>

        {/* Franja de cifras */}
        <div className="nos-stats-franja">
          <ul className="nos-container nos-stats" ref={statsRef}>
            {ESTADISTICAS.map((s) => (
              <li key={s.es}>
                <span className="nos-stat-num notranslate" translate="no">
                  <Contador valor={s.valor} activo={statsVisibles} />
                  {s.sufijo}
                </span>
                <span className="nos-stat-texto">{EN ? s.en : s.es}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ ¿QUIÉNES SOMOS? ============ */}
      <section className="nos-quienes">
        <div className="nos-container nos-quienes-grid">
          <div className="nos-quienes-texto">
            <p className="nos-kicker">{t.quienesKicker}</p>
            <h2>{t.quienesTitulo}</h2>
            <p>{t.quienesP1}</p>
            <p>{t.quienesP2}</p>

            <ul className="nos-puntos">
              {t.puntos.map((p) => (
                <li key={p}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          {/* Mosaico de ingenieros */}
          <div className="nos-equipo">
            <div className="nos-equipo-mosaico">
              {INGENIEROS.slice(0, 3).map((ing, i) => (
                <FotoIngeniero key={ing.foto} ing={ing} grande={i === 0} />
              ))}
            </div>

            <div className="nos-sello">
              <span className="nos-sello-icono" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="9" r="6" />
                  <path d="M9.5 9l1.8 1.8L15 7.2" />
                  <path d="M8.5 14.3 7 22l5-3 5 3-1.5-7.7" />
                </svg>
              </span>
              <span>
                <strong>{t.sello1}</strong>
                <small>{t.sello2}</small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 👉 Aquí debajo van el resto de tus secciones de Nosotros */}
    </main>
  );
}

export default NosotrosPage;