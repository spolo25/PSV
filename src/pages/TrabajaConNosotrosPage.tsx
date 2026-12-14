import { Link } from "react-router-dom";
import TrabajaConNosotros from "./TrabajaConNosotros";

function TrabajaConNosotrosPage() {
  return (
    <>
      <style>{estilos}</style>

      <main className="tcp">
        {/* ============ CABECERA ============ */}
        <section className="tcp-hero">
          <div className="tcp-hero-inner">
            <nav className="tcp-breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <Link to="/contactanos">Contáctanos</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Trabaja con nosotros</span>
            </nav>

            <p className="tcp-eyebrow">ÚNETE AL EQUIPO</p>
            <h1>Trabaja con nosotros</h1>
            <p className="tcp-hero-texto">
              Forma parte de una empresa peruana especializada en cimentaciones
              profundas, con proyectos en todo el Perú y Latinoamérica.
            </p>
          </div>
        </section>

        {/* ============ FORMULARIO DE POSTULACIÓN ============ */}
        <div className="tcp-formulario">
          <TrabajaConNosotros />
        </div>
      </main>
    </>
  );
}

/* Paleta oficial PSV: #C0D3E9 #4F8CB9 #354080 #253C7F #777776 #F4F4F4 */
const estilos = `
.tcp {
  background: #F4F4F4;
  font-family: "Barlow", "Helvetica Neue", Arial, sans-serif;
}

/* Cabecera azul */
.tcp-hero {
  position: relative;
  overflow: hidden;
  background: #253C7F;
  color: #FFFFFF;
}

.tcp-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 85% 15%, rgba(79, 140, 185, 0.5), transparent 55%),
    radial-gradient(circle at 5% 95%, rgba(53, 64, 128, 0.7), transparent 50%);
}

.tcp-hero-inner {
  position: relative;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(90px, 12vw, 140px) clamp(20px, 5vw, 56px) clamp(130px, 14vw, 180px);
}

.tcp-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
}

.tcp-breadcrumb a {
  color: inherit;
  text-decoration: none;
}

.tcp-breadcrumb a:hover {
  color: #C0D3E9;
}

.tcp-breadcrumb [aria-current="page"] {
  color: #C0D3E9;
  font-weight: 600;
}

.tcp-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 18px;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.14em;
  color: #C0D3E9;
}

.tcp-eyebrow::before {
  content: "";
  width: 40px;
  height: 3px;
  background: #4F8CB9;
}

.tcp-hero h1 {
  max-width: 14ch;
  margin: 0 0 20px;
  font-family: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  font-weight: 700;
  font-size: clamp(2.8rem, 6.5vw, 5.2rem);
  line-height: 0.95;
  color: #FFFFFF;
}

.tcp-hero-texto {
  max-width: 52ch;
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
}

/* El formulario se monta sobre el borde del azul */
.tcp-formulario {
  position: relative;
  z-index: 2;
  margin-top: clamp(-120px, -10vw, -80px);
}

.tcp-formulario .tcn {
  padding-top: 0;
  background: transparent;
}
`;

export default TrabajaConNosotrosPage;