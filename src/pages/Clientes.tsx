import type { SyntheticEvent } from "react";

// 👉 Tus clientes. Los nombres de archivo deben coincidir con los de public/clientes/
const clientes = [
  { nombre: "Southern Peru", logo: "/clientes/south.png" },
  { nombre: "Bechtel", logo: "/clientes/bechtel.svg" },
  { nombre: "SIMA Perú", logo: "/clientes/SIMA.jpeg" },
  { nombre: "Shougang Hierro Perú", logo: "/clientes/shougang.png" },
  { nombre: "Petrotal", logo: "/clientes/petrotal.png" },
  { nombre: "OHL", logo: "/clientes/ohl.jpg" },
  { nombre: "Sacyr", logo: "/clientes/sacyr.png" },
  { nombre: "Cementos Selva", logo: "/clientes/cementos.jpeg" },
  { nombre: "Fenix Power", logo: "/clientes/fenix.jpg" },
  { nombre: "Vopak", logo: "/clientes/vopak.png" },
  { nombre: "Mall Aventura", logo: "/clientes/mall.png" },
  { nombre: "JJC Contratistas", logo: "/clientes/jjc.jpeg" },
  { nombre: "Cosapi", logo: "/clientes/cosapi.png" },
];

// Mínimo de logos en la fila para que siempre llene la pantalla
const MINIMO_LOGOS = 14;

function mostrarNombre(e: SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget;
  img.style.display = "none";
  const texto = img.nextElementSibling as HTMLElement | null;
  if (texto) texto.style.display = "flex";
}

function Clientes() {
  // Repite la lista hasta llegar al mínimo
  const repeticiones = Math.max(1, Math.ceil(MINIMO_LOGOS / clientes.length));
  const base = Array.from({ length: repeticiones }, () => clientes).flat();

  // La pista tiene la lista dos veces: así el movimiento es infinito y sin saltos
  const pista = [...base, ...base];
  const duracion = `${base.length * 3.5}s`;

  return (
    <>
      <style>{estilos}</style>

      <section className="cli" aria-labelledby="clientes-titulo">
        <div className="cli-container">
          <div className="cli-header">
            <p className="cli-kicker">Nuestros clientes</p>
            <h2 id="clientes-titulo">
              Empresas que confían en <span>PSV</span>
            </h2>
          </div>
        </div>

        {/* Lista accesible para lectores de pantalla */}
        <ul className="cli-sr">
          {clientes.map((cliente) => (
            <li key={cliente.nombre}>{cliente.nombre}</li>
          ))}
        </ul>

        <div className="cli-carrusel" aria-hidden="true">
          <div className="cli-pista" style={{ animationDuration: duracion }}>
            {pista.map((cliente, index) => (
              <div className="cli-logo" key={`${cliente.nombre}-${index}`}>
                {/* Caja de tamaño fijo: todos los logos ocupan lo mismo */}
                <div className="cli-marco">
                  <img
                    src={cliente.logo}
                    alt=""
                    loading="lazy"
                    onError={mostrarNombre}
                  />
                  <span className="cli-logo-texto">{cliente.nombre}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* ESTILOS — Paleta oficial PSV · Fondo blanco · Gris #575756 · Montserrat */
/* ================================================================== */
const estilos = `
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap");

.cli {
  position: relative;
  padding: clamp(64px, 8vw, 100px) 0;
  overflow: hidden;
  background: #ffffff;
  font-family: "Montserrat", "Helvetica Neue", Arial, sans-serif;
}

.cli-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 56px);
}

/* ---------- Encabezado ---------- */
.cli .cli-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin: 0 0 clamp(40px, 5vw, 60px);
  text-align: center;
}

.cli-kicker {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  font-weight: 600;
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #4f8cb9;
}

.cli-kicker::before,
.cli-kicker::after {
  content: "";
  width: 32px;
  height: 2px;
  background: #4f8cb9;
}

.cli .cli-header h2 {
  margin: 0;
  font-family: "Montserrat", "Helvetica Neue", Arial, sans-serif;
  font-weight: 800;
  font-size: clamp(1.8rem, 3.6vw, 2.8rem);
  line-height: 1.1;
  text-align: center;
  color: #253c7f;
}

/* Segunda parte del título: gris de la paleta */
.cli .cli-header h2 span {
  color: #575756;
}

/* Oculto visualmente, pero lo leen los lectores de pantalla */
.cli-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  border: 0;
}

/* ---------- Carrusel ---------- */
.cli-carrusel {
  position: relative;
  overflow: hidden;
  padding: 28px 0;
  background: #ffffff;
  border-top: 1px solid #ececec;
  border-bottom: 1px solid #ececec;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%);
}

.cli-pista {
  display: flex;
  align-items: center;
  width: max-content;
  animation-name: cli-mover;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
}

.cli-carrusel:hover .cli-pista {
  animation-play-state: paused;
}

/* Se mueve exactamente la mitad: la segunda copia ocupa el lugar de la primera */
@keyframes cli-mover {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

/* ---------- Cada cliente ---------- */
.cli-logo {
  position: relative;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 280px;
  height: 130px;
  padding: 10px 34px;
  box-sizing: border-box;
}

/* Línea fina separadora entre clientes */
.cli-logo::after {
  content: "";
  position: absolute;
  top: 20%;
  right: 0;
  bottom: 20%;
  width: 1px;
  background: #e6e6e6;
}

/* Caja fija: el logo queda SIEMPRE dentro, sin cortarse ni deformarse */
.cli-marco {
  position: relative;
  width: 210px;
  height: 110px;
  overflow: hidden;
}

.cli .cli-marco img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  max-width: none;
  margin: 0;
  object-fit: contain;
  object-position: center;
  mix-blend-mode: multiply; /* los JPG con fondo blanco se funden con la página */
  transition: transform 250ms ease;
}

.cli-logo:hover .cli-marco img {
  transform: scale(1.08);
}

/* Nombre que aparece en la caja si el logo no carga */
.cli-logo-texto {
  display: none;
  position: absolute;
  inset: 0;
  align-items: center;
  justify-content: center;
  font-family: "Montserrat", "Helvetica Neue", Arial, sans-serif;
  font-weight: 700;
  font-size: 1.15rem;
  line-height: 1.2;
  text-align: center;
  color: #575756;
}

/* ---------- Celular ---------- */
@media (max-width: 640px) {
  .cli-logo {
    width: 200px;
    height: 100px;
    padding: 8px 22px;
  }

  .cli-marco {
    width: 156px;
    height: 80px;
  }

  .cli-logo-texto {
    font-size: 0.95rem;
  }
}

/* ---------- Sin animación para quien lo prefiera ---------- */
@media (prefers-reduced-motion: reduce) {
  .cli-pista {
    animation: none;
  }
}
`;

export default Clientes;
