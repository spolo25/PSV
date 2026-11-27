import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

// 👉 Pega aquí tu Access Key de Web3Forms
const WEB3FORMS_KEY = "TU_ACCESS_KEY_AQUI";

type FormData = {
  nombre: string;
  email: string;
  celular: string;
  empresa: string;
  mensaje: string;
};

const initialForm: FormData = {
  nombre: "",
  email: "",
  celular: "",
  empresa: "",
  mensaje: "",
};

type Estado = "idle" | "enviando" | "enviado" | "error";

function Contacto() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [estado, setEstado] = useState<Estado>("idle");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (estado === "enviado" || estado === "error") setEstado("idle");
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
          subject: `Nueva consulta web - ${form.nombre}`,
          from_name: "Web PSV Constructores",
          replyto: form.email,
          Nombre: form.nombre,
          Email: form.email,
          Celular: form.celular || "No indicado",
          Empresa: form.empresa || "No indicada",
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

      <section className="contacto" id="contacto">
        {/* IMAGEN */}
        <div className="contacto-imagen">
          <img
            src="/slider/oficina.png"
            alt="Recepción de la oficina de PSV Constructores"
            loading="lazy"
          />
          <div className="contacto-imagen-overlay" />

          <div className="contacto-imagen-card">
            <p className="contacto-imagen-kicker">Visítanos</p>
            <p className="contacto-imagen-direccion">
              Av. del Pinar 180, Chacarilla del Estanque
              <br />
              Santiago de Surco, Lima
            </p>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="contacto-form-wrap">
          <header className="contacto-header">
            <p className="contacto-kicker">Hablemos de tu proyecto</p>
            <h2>Contáctanos</h2>
            <p className="contacto-intro">
              Déjanos tus datos y un especialista se comunicará contigo para
              brindarte más información sobre nuestros servicios.
            </p>
          </header>

          <form className="contacto-form" onSubmit={handleSubmit}>
            {/* Campo oculto anti-spam (no lo borres) */}
            <input
              type="checkbox"
              name="botcheck"
              className="contacto-botcheck"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />

            <div className="contacto-campo contacto-campo-full">
              <label htmlFor="nombre">Nombres y apellidos</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                required
                value={form.nombre}
                onChange={handleChange}
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>

            <div className="contacto-campo">
              <label htmlFor="celular">Celular</label>
              <input
                id="celular"
                name="celular"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                value={form.celular}
                onChange={handleChange}
              />
            </div>

            <div className="contacto-campo contacto-campo-full">
              <label htmlFor="empresa">
                Empresa <span className="contacto-opcional">(opcional)</span>
              </label>
              <input
                id="empresa"
                name="empresa"
                type="text"
                autoComplete="organization"
                value={form.empresa}
                onChange={handleChange}
              />
            </div>

            <div className="contacto-campo contacto-campo-full">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                required
                value={form.mensaje}
                onChange={handleChange}
              />
            </div>

            <div className="contacto-acciones contacto-campo-full">
              <button
                type="submit"
                className="contacto-boton"
                disabled={estado === "enviando"}
              >
                {estado === "enviando" ? "Enviando..." : "Enviar mensaje"}
              </button>

              <p
                className={`contacto-estado ${
                  estado === "error" ? "is-error" : ""
                } ${estado === "enviado" ? "is-ok" : ""}`}
                role="status"
              >
                {estado === "enviado" &&
                  "¡Gracias! Recibimos tu mensaje y pronto nos pondremos en contacto contigo."}
                {estado === "error" &&
                  "No pudimos enviar tu mensaje. Inténtalo de nuevo o escríbenos a obras@psv.com.pe."}
              </p>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

/* ================================================================== */
/* ESTILOS — Paleta oficial PSV                                        */
/* #253c7f · #354080 · #4f8cb9 · #c0d3e9 · #777776 · #f4f4f4           */
/* ================================================================== */
const estilos = `
@import url("https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap");

.contacto {
  --ct-primary: #253c7f;
  --ct-mid: #354080;
  --ct-accent: #4f8cb9;
  --ct-light: #c0d3e9;
  --ct-deep: #1b2c5e;
  --ct-gray: #777776;
  --ct-bg: #f4f4f4;
  --ct-text: #4a4a49;
  --ct-line: #dcdcdc;
  --ct-gradient: linear-gradient(90deg, #c0d3e9 0%, #4f8cb9 29%, #354080 68%, #253c7f 96%);
  --ct-display: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  --ct-body: "Barlow", "Helvetica Neue", Arial, sans-serif;

  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  min-height: 680px;
  font-family: var(--ct-body);
  background: var(--ct-bg);
}

/* Línea con el degradado del logo arriba de la sección */
.contacto::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  height: 6px;
  background: var(--ct-gradient);
}

.contacto *,
.contacto *::before,
.contacto *::after {
  box-sizing: border-box;
}

/* ---------- Imagen ---------- */
.contacto-imagen {
  position: relative;
  min-height: 420px;
  overflow: hidden;
  background: var(--ct-deep);
}

.contacto-imagen img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.contacto-imagen-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(0deg, rgba(27, 44, 94, 0.92) 0%, rgba(27, 44, 94, 0.35) 45%, rgba(27, 44, 94, 0) 70%);
}

.contacto-imagen-card {
  position: absolute;
  left: clamp(24px, 4vw, 56px);
  bottom: clamp(24px, 4vw, 56px);
  padding-left: 18px;
  border-left: 3px solid var(--ct-accent);
  color: #ffffff;
}

.contacto-imagen-kicker {
  margin: 0 0 6px;
  font-weight: 600;
  color: var(--ct-light);
}

.contacto-imagen-direccion {
  margin: 0;
  font-family: var(--ct-display);
  font-weight: 700;
  font-size: clamp(1.4rem, 2.2vw, 1.8rem);
  line-height: 1.15;
}

/* ---------- Formulario ---------- */
.contacto-form-wrap {
  align-self: center;
  width: 100%;
  max-width: 640px;
  padding: clamp(56px, 7vw, 96px) clamp(24px, 5vw, 72px);
}

.contacto-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  font-weight: 600;
  color: var(--ct-accent);
}

.contacto-kicker::before {
  content: "";
  width: 32px;
  height: 3px;
  background: var(--ct-accent);
}

.contacto-header h2 {
  margin: 0 0 14px;
  font-family: var(--ct-display);
  font-weight: 700;
  font-size: clamp(2.6rem, 4.5vw, 3.6rem);
  line-height: 0.95;
  color: var(--ct-primary);
}

.contacto-intro {
  max-width: 48ch;
  margin: 0 0 36px;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--ct-text);
}

.contacto-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 16px;
}

.contacto-botcheck {
  display: none;
}

.contacto-campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.contacto-campo-full {
  grid-column: 1 / -1;
}

.contacto-campo label {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--ct-deep);
}

.contacto-opcional {
  font-weight: 400;
  color: var(--ct-gray);
}

.contacto-campo input,
.contacto-campo textarea {
  width: 100%;
  padding: 14px 16px;
  border: 1.5px solid var(--ct-line);
  border-radius: 2px;
  background: #ffffff;
  font: inherit;
  font-size: 1rem;
  color: var(--ct-deep);
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.contacto-campo textarea {
  resize: vertical;
  min-height: 130px;
}

.contacto-campo input:hover,
.contacto-campo textarea:hover {
  border-color: var(--ct-light);
}

.contacto-campo input:focus,
.contacto-campo textarea:focus {
  outline: none;
  border-color: var(--ct-primary);
  box-shadow: 0 0 0 3px rgba(79, 140, 185, 0.25);
}

.contacto-acciones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 16px 24px;
  margin-top: 8px;
}

.contacto-boton {
  min-height: 54px;
  padding: 0 36px;
  border: 0;
  border-radius: 2px;
  background: var(--ct-primary);
  color: #ffffff;
  font: inherit;
  font-weight: 600;
  font-size: 1.05rem;
  cursor: pointer;
  transition: background-color 180ms ease;
}

.contacto-boton:hover {
  background: var(--ct-accent);
}

.contacto-boton:focus-visible {
  outline: 3px solid var(--ct-accent);
  outline-offset: 3px;
}

.contacto-boton:disabled {
  opacity: 0.7;
  cursor: wait;
}

.contacto-estado {
  margin: 0;
  font-size: 0.95rem;
}

.contacto-estado.is-ok {
  color: #1f7a4a;
  font-weight: 500;
}

.contacto-estado.is-error {
  color: #b42318;
  font-weight: 500;
}

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .contacto {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .contacto-imagen {
    min-height: 320px;
  }

  .contacto-form-wrap {
    max-width: none;
  }
}

@media (max-width: 560px) {
  .contacto-form {
    grid-template-columns: 1fr;
  }
}
`;

export default Contacto;