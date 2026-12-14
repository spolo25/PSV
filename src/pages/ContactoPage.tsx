import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";

// 👉 La misma clave de Web3Forms que usas en Contacto.tsx
const WEB3FORMS_KEY = "4a3d0652-6db8-4376-a078-fefbf3c87403";

const TELEFONO = "(01) 372 1145";
const TELEFONO_LINK = "tel:+5113721145";
const CORREO = "obras@psv.com.pe";
const DIRECCION =
  "Av. del Pinar 180, Chacarilla del Estanque, Santiago de Surco, Lima";


const MAPA_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  DIRECCION
)}`;

const servicios = [
  "Pilotes pre-excavados",
  "Pilotes hincados",
  "Obras portuarias",
  "Anclajes",
  "Micropilotes",
  "Ensayos de pilotes",
  "Otro / No estoy seguro",
];

const pasos = [
  "Envías tu consulta con los datos de tu proyecto.",
  "Un especialista revisa tu requerimiento.",
  "Te contactamos para coordinar los siguientes pasos.",
];

type FormData = {
  nombre: string;
  empresa: string;
  email: string;
  celular: string;
  servicio: string;
  ubicacion: string;
  mensaje: string;
  autorizo: boolean;
};

const initialForm: FormData = {
  nombre: "",
  empresa: "",
  email: "",
  celular: "",
  servicio: "",
  ubicacion: "",
  mensaje: "",
  autorizo: false,
};

type Estado = "idle" | "enviando" | "enviado" | "error";

function ContactoPage() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [estado, setEstado] = useState<Estado>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const valor =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm({ ...form, [name]: valor });
    if (estado === "error") setEstado("idle");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const botcheck = (
      e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement
    )?.checked;
    if (botcheck) return;

    setEstado("enviando");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Nueva consulta web - ${form.servicio} - ${form.nombre}`,
          from_name: "Web PSV Constructores",
          replyto: form.email,
          Nombre: form.nombre,
          Empresa: form.empresa || "No indicada",
          Email: form.email,
          Celular: form.celular || "No indicado",
          Servicio: form.servicio,
          "Ubicación del proyecto": form.ubicacion || "No indicada",
          Mensaje: form.mensaje,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setEstado("enviado");
        setForm(initialForm);
      } else {
        setEstado("error");
      }
    } catch {
      setEstado("error");
    }
  };

  return (
    <>
      <style>{estilos}</style>

      <main className="cpg">
        {/* ============ CABECERA ============ */}
        <section className="cpg-hero">
          <div className="cpg-hero-inner">
            <nav className="cpg-breadcrumb" aria-label="Ruta de navegación">
              <Link to="/">Inicio</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Contáctanos</span>
            </nav>

            <p className="cpg-eyebrow">CONVERSEMOS</p>
            <h1>¿Tienes un proyecto en mente?</h1>
            <p className="cpg-hero-texto">
              Cuéntanos sobre tu proyecto y te ayudaremos a encontrar la
              solución de cimentación más adecuada.
            </p>
            <Link to="/trabaja-con-nosotros" className="cpg-trabaja">
                          <span className="cpg-trabaja-icono" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="7" width="18" height="13" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18" />
                </svg>
              </span>
              <span className="cpg-trabaja-texto">
                <strong>¿Deseas trabajar con nosotros?</strong>
                <small>Envía tu postulación</small>
              </span>
              <span className="cpg-trabaja-flecha" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                                  </svg>
              </span>
            </Link>
          </div>
        </section>

        {/* ============ PANEL + FORMULARIO ============ */}
        <section className="cpg-main">
          <div className="cpg-container cpg-grid">
            {/* Panel izquierdo */}
            <aside className="cpg-panel">
              <h2>Datos de contacto</h2>

              <ul className="cpg-datos">
                <li>
                  <span className="cpg-dato-icono">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
                    </svg>
                  </span>
                  <div>
                    <span className="cpg-dato-label">Teléfono</span>
                    <a href={TELEFONO_LINK}>{TELEFONO}</a>
                  </div>
                </li>

                <li>
                  <span className="cpg-dato-icono">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 5h18v14H3V5Zm2 2v.4l7 4.6 7-4.6V7H5Zm14 2.8-7 4.6-7-4.6V17h14V9.8Z" />
                    </svg>
                  </span>
                  <div>
                    <span className="cpg-dato-label">Correo</span>
                    <a href={`mailto:${CORREO}`}>{CORREO}</a>
                  </div>
                </li>

                <li>
                  <span className="cpg-dato-icono">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
                    </svg>
                  </span>
                  <div>
                    <span className="cpg-dato-label">Oficina</span>
                    <a href={MAPA_LINK} target="_blank" rel="noopener noreferrer">
                      {DIRECCION}
                    </a>
                  </div>
                </li>
              </ul>

              <div className="cpg-pasos">
                <h3>¿Qué pasa después?</h3>
                <ol>
                  {pasos.map((paso, index) => (
                    <li key={paso}>
                      <span className="cpg-paso-num">{index + 1}</span>
                      <p>{paso}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            {/* Formulario */}
            <div className="cpg-form-card">
              {estado === "enviado" ? (
                <div className="cpg-exito" role="status">
                  <span className="cpg-exito-icono">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <h2>¡Gracias por escribirnos!</h2>
                  <p>
                    Recibimos tu consulta. Un especialista de PSV se pondrá en
                    contacto contigo.
                  </p>
                  <button
                    type="button"
                    className="cpg-boton"
                    onClick={() => setEstado("idle")}
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <>
                  <header className="cpg-form-header">
                    <h2>Envíanos tu consulta</h2>
                    <p>
                      Los campos con <span aria-hidden="true">*</span> son
                      obligatorios.
                    </p>
                  </header>

                  <form className="cpg-form" onSubmit={handleSubmit}>
                    <input
                      type="checkbox"
                      name="botcheck"
                      className="cpg-oculto"
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                    />

                    <div className="cpg-campo">
                      <label htmlFor="cpg-nombre">Nombres y apellidos *</label>
                      <input
                        id="cpg-nombre"
                        name="nombre"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.nombre}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="cpg-campo">
                      <label htmlFor="cpg-empresa">Empresa</label>
                      <input
                        id="cpg-empresa"
                        name="empresa"
                        type="text"
                        autoComplete="organization"
                        value={form.empresa}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="cpg-campo">
                      <label htmlFor="cpg-email">Correo electrónico *</label>
                      <input
                        id="cpg-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="cpg-campo">
                      <label htmlFor="cpg-celular">Celular</label>
                      <input
                        id="cpg-celular"
                        name="celular"
                        type="tel"
                        autoComplete="tel"
                        inputMode="tel"
                        value={form.celular}
                        onChange={handleChange}
                      />
                    </div>

                    <fieldset className="cpg-campo-full cpg-servicios">
                      <legend>¿Qué servicio necesitas? *</legend>
                      <div className="cpg-chips">
                        {servicios.map((servicio) => (
                          <label
                            key={servicio}
                            className={`cpg-chip ${
                              form.servicio === servicio ? "is-active" : ""
                            }`}
                          >
                            <input
                              type="radio"
                              name="servicio"
                              value={servicio}
                              required
                              checked={form.servicio === servicio}
                              onChange={handleChange}
                            />
                            {servicio}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <div className="cpg-campo cpg-campo-full">
                      <label htmlFor="cpg-ubicacion">
                        Ubicación del proyecto
                      </label>
                      <input
                        id="cpg-ubicacion"
                        name="ubicacion"
                        type="text"
                        placeholder="Ej.: Lima, Arequipa, Santiago de Chile..."
                        value={form.ubicacion}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="cpg-campo cpg-campo-full">
                      <label htmlFor="cpg-mensaje">
                        Cuéntanos sobre tu proyecto *
                      </label>
                      <textarea
                        id="cpg-mensaje"
                        name="mensaje"
                        rows={6}
                        required
                        placeholder="Tipo de obra, plazos estimados, estudios de suelo disponibles..."
                        value={form.mensaje}
                        onChange={handleChange}
                      />
                    </div>

                    <label className="cpg-campo-full cpg-check">
                      <input
                        type="checkbox"
                        name="autorizo"
                        required
                        checked={form.autorizo}
                        onChange={handleChange}
                      />
                      Autorizo a PSV Constructores a usar mis datos para
                      responder a mi consulta.
                    </label>

                    <div className="cpg-campo-full cpg-acciones">
                      <button
                        type="submit"
                        className="cpg-boton"
                        disabled={estado === "enviando"}
                      >
                        {estado === "enviando"
                          ? "Enviando..."
                          : "Enviar consulta"}
                      </button>

                      {estado === "error" && (
                        <p className="cpg-error" role="alert">
                          No pudimos enviar tu consulta. Inténtalo de nuevo o
                          escríbenos a {CORREO}.
                        </p>
                      )}
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>


      </main>
    </>
  );
}

/* ================================================================== */
/* ESTILOS (incluidos aquí, no necesita archivo .css)                  */
/* ================================================================== */
const estilos = `
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap");

.cpg {
  --c-primary: #253c7f;
  --c-mid: #354080;
  --c-accent: #4f8cb9;
  --c-light: #c0d3e9;
  --c-deep: #1b2c5e;
  --c-gray: #777776;
  --c-bg: #f4f4f4;
  --c-text: #4a4a49;
  --c-line: #dcdcdc;
  --c-gradient: linear-gradient(135deg, #c0d3e9 0%, #4f8cb9 29%, #354080 68%, #253c7f 96%);
  --c-display: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  --c-body: "Barlow", "Helvetica Neue", Arial, sans-serif;

  font-family: var(--c-body);
  color: var(--c-text);
  background: var(--c-bg);
}

.cpg *,
.cpg *::before,
.cpg *::after {
  box-sizing: border-box;
}

.cpg :focus-visible {
  outline: 3px solid var(--c-accent);
  outline-offset: 3px;
}

.cpg-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 56px);
}

/* ---------- Cabecera ---------- */
.cpg-hero {
  position: relative;
  overflow: hidden;
  background: var(--c-deep);
  color: #ffffff;
}

.cpg-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at 85% 15%, rgba(79, 140, 185, 0.5), transparent 55%),
    radial-gradient(circle at 5% 95%, rgba(53, 64, 128, 0.7), transparent 50%);
}

.cpg-hero-inner {
  position: relative;
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(90px, 12vw, 140px) clamp(20px, 5vw, 56px) clamp(140px, 15vw, 190px);
}

.cpg-breadcrumb {
  display: flex;
  gap: 10px;
  margin-bottom: 28px;
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.7);
}

.cpg-breadcrumb a {
  color: inherit;
  text-decoration: none;
}

.cpg-breadcrumb a:hover {
  color: var(--c-light);
}

.cpg-breadcrumb [aria-current="page"] {
  color: var(--c-light);
  font-weight: 600;
}

.cpg-eyebrow {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 18px;
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.14em;
  color: var(--c-light);
}

.cpg-eyebrow::before {
  content: "";
  width: 40px;
  height: 3px;
  background: var(--c-accent);
}

.cpg-hero h1 {
  max-width: 14ch;
  margin: 0 0 20px;
  font-family: var(--c-display);
  font-weight: 700;
  font-size: clamp(2.8rem, 6.5vw, 5.2rem);
  line-height: 0.95;
  color: #ffffff;
}

.cpg-hero-texto {
  max-width: 52ch;
  margin: 0;
  font-size: 1.15rem;
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.86);
}
/* ---------- Botón "¿Deseas trabajar con nosotros?" ---------- */
.cpg-trabaja {
  display: inline-flex;
  align-items: center;
  gap: 14px;
  margin-top: 32px;
  padding: 12px 14px 12px 12px;
  border: 1.5px solid rgba(192, 211, 233, 0.45);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: #FFFFFF;
  text-decoration: none;
  backdrop-filter: blur(4px);
  transition: background 200ms ease, border-color 200ms ease, transform 200ms ease;
}

.cpg-trabaja:hover {
  border-color: #FFFFFF;
  background: rgba(255, 255, 255, 0.16);
  transform: translateY(-2px);
}

.cpg-trabaja-icono {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #4F8CB9;
}

.cpg-trabaja-icono svg,
.cpg-trabaja-flecha svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: #FFFFFF;
  stroke-width: 1.9;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cpg-trabaja-texto {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.cpg-trabaja-texto strong {
  font-weight: 600;
  font-size: 1.02rem;
}

.cpg-trabaja-texto small {
  font-size: 0.85rem;
  color: #C0D3E9;
}

.cpg-trabaja-flecha {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  margin-left: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  transition: transform 200ms ease;
}

.cpg-trabaja:hover .cpg-trabaja-flecha {
  transform: translateX(3px);
}
/* ---------- Grid principal ---------- */
.cpg-main {
  position: relative;
  z-index: 2;
  margin-top: clamp(-120px, -10vw, -80px);
  padding-bottom: clamp(64px, 9vw, 112px);
}

.cpg-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
  align-items: start;
  box-shadow: 0 30px 70px rgba(27, 44, 94, 0.18);
}

/* ---------- Panel izquierdo ---------- */
.cpg-panel {
  position: relative;
  align-self: stretch;
  padding: clamp(32px, 4vw, 52px);
  background: var(--c-primary);
  color: #ffffff;
  overflow: hidden;
}

.cpg-panel::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 6px;
  background: var(--c-gradient);
}

.cpg-panel::after {
  content: "";
  position: absolute;
  right: -90px;
  bottom: -90px;
  width: 260px;
  height: 260px;
  border: 40px solid rgba(192, 211, 233, 0.08);
  border-radius: 50%;
}

.cpg-panel h2 {
  margin: 0 0 28px;
  font-family: var(--c-display);
  font-weight: 700;
  font-size: 2rem;
  line-height: 1;
}

.cpg-datos {
  display: flex;
  flex-direction: column;
  gap: 22px;
  margin: 0 0 40px;
  padding: 0;
  list-style: none;
}

.cpg-datos li {
  display: flex;
  align-items: flex-start;
  gap: 16px;
}

.cpg-dato-icono {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  background: rgba(192, 211, 233, 0.15);
  color: var(--c-light);
}

.cpg-dato-icono svg {
  width: 22px;
  height: 22px;
  fill: currentColor;
}

.cpg-dato-label {
  display: block;
  margin-bottom: 4px;
  font-size: 0.85rem;
  color: var(--c-light);
}

.cpg-datos a {
  color: #ffffff;
  font-weight: 600;
  font-size: 1.05rem;
  line-height: 1.4;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.cpg-datos a:hover {
  color: var(--c-light);
}

.cpg-pasos {
  position: relative;
  z-index: 1;
  padding-top: 32px;
  border-top: 1px solid rgba(192, 211, 233, 0.25);
}

.cpg-pasos h3 {
  margin: 0 0 20px;
  font-family: var(--c-display);
  font-weight: 700;
  font-size: 1.5rem;
}

.cpg-pasos ol {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.cpg-pasos li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.cpg-paso-num {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--c-accent);
  font-family: var(--c-display);
  font-weight: 700;
}

.cpg-pasos p {
  margin: 4px 0 0;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
}

/* ---------- Formulario ---------- */
.cpg-form-card {
  padding: clamp(32px, 4vw, 56px);
  background: #ffffff;
}

.cpg-form-header {
  margin-bottom: 32px;
}

.cpg-form-header h2 {
  margin: 0 0 8px;
  font-family: var(--c-display);
  font-weight: 700;
  font-size: clamp(2rem, 3.4vw, 2.6rem);
  line-height: 1;
  color: var(--c-primary);
}

.cpg-form-header p {
  margin: 0;
  font-size: 0.92rem;
  color: var(--c-gray);
}

.cpg-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 18px;
}

.cpg-oculto {
  display: none;
}

.cpg-campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cpg-campo-full {
  grid-column: 1 / -1;
}

.cpg-campo label,
.cpg-servicios legend {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--c-deep);
}

.cpg-campo input,
.cpg-campo textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--c-line);
  border-radius: 2px;
  background: #ffffff;
  font: inherit;
  font-size: 1rem;
  color: var(--c-deep);
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.cpg-campo input::placeholder,
.cpg-campo textarea::placeholder {
  color: #a5a5a4;
}

.cpg-campo textarea {
  resize: vertical;
  min-height: 150px;
}

.cpg-campo input:focus,
.cpg-campo textarea:focus {
  outline: none;
  border-color: var(--c-primary);
  box-shadow: 0 0 0 3px rgba(79, 140, 185, 0.25);
}

/* Botones de servicio */
.cpg-servicios {
  margin: 0;
  padding: 0;
  border: 0;
}

.cpg-servicios legend {
  margin-bottom: 12px;
  padding: 0;
}

.cpg-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.cpg-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0 18px;
  border: 1.5px solid var(--c-line);
  border-radius: 2px;
  background: #ffffff;
  font-weight: 500;
  font-size: 0.95rem;
  color: var(--c-primary);
  cursor: pointer;
  transition: border-color 160ms ease, background-color 160ms ease, color 160ms ease;
}

.cpg-chip input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.cpg-chip:hover {
  border-color: var(--c-accent);
}

.cpg-chip.is-active {
  border-color: var(--c-primary);
  background: var(--c-primary);
  color: #ffffff;
}

.cpg-chip:has(input:focus-visible) {
  outline: 3px solid var(--c-accent);
  outline-offset: 2px;
}

/* Autorización */
.cpg-check {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.95rem;
  line-height: 1.5;
  cursor: pointer;
}

.cpg-check input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: var(--c-primary);
}

.cpg-acciones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
}

.cpg-boton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 54px;
  padding: 0 40px;
  border: 0;
  border-radius: 2px;
  background: var(--c-primary);
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  font-size: 1.05rem;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.cpg-boton:hover {
  background: var(--c-accent);
}

.cpg-boton:disabled {
  opacity: 0.7;
  cursor: wait;
}

.cpg-error {
  margin: 0;
  font-weight: 500;
  color: #b42318;
}

/* Éxito */
.cpg-exito {
  padding: 48px 0;
  text-align: center;
}

.cpg-exito-icono {
  display: inline-grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-bottom: 24px;
  border-radius: 50%;
  background: var(--c-primary);
  color: #ffffff;
}

.cpg-exito-icono svg {
  width: 36px;
  height: 36px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.cpg-exito h2 {
  margin: 0 0 12px;
  font-family: var(--c-display);
  font-weight: 700;
  font-size: 2.4rem;
  color: var(--c-primary);
}

.cpg-exito p {
  max-width: 42ch;
  margin: 0 auto 32px;
  line-height: 1.6;
}

/* ---------- Mapa ---------- */
.cpg-mapa {
  border-top: 6px solid var(--c-accent);
}

.cpg-mapa iframe {
  display: block;
  width: 100%;
  height: 420px;
  border: 0;
  filter: grayscale(0.35);
}

/* ---------- Responsive ---------- */
@media (max-width: 960px) {
  .cpg-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .cpg-form {
    grid-template-columns: 1fr;
  }

  .cpg-chip {
    flex: 1 1 100%;
  }

  .cpg-mapa iframe {
    height: 320px;
  }
}
`;

export default ContactoPage;