import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

// 👉 La misma clave de Web3Forms que usas en ContactoPage
const WEB3FORMS_KEY = "4a3d0652-6db8-4376-a078-fefbf3c87403";

// 👉 Pon true SOLO si tienen el plan de pago de Web3Forms (permite adjuntar archivos)
const ADJUNTAR_CV = false;
const MAX_MB = 5;

const areas = [
  "Ingeniería",
  "Operaciones en obra",
  "Ensayos de pilotes",
  "Seguridad y medio ambiente",
  "Administración",
  "Otra",
];

const experiencias = [
  "Sin experiencia / Practicante",
  "Menos de 2 años",
  "2 a 5 años",
  "5 a 10 años",
  "Más de 10 años",
];

const razones = [
  {
    titulo: "Proyectos de gran escala",
    texto: "Participa en obras de cimentación profunda en todo el Perú y Latinoamérica.",
  },
  {
    titulo: "Equipos de alta gama",
    texto: "Trabaja con maquinaria propia, moderna y de grandes capacidades.",
  },
  {
    titulo: "Crecimiento profesional",
    texto: "Aprende junto a un staff especializado y con certificación PDCA.",
  },
];

type Postulacion = {
  nombre: string;
  email: string;
  celular: string;
  ciudad: string;
  area: string;
  experiencia: string;
  cv: string;
  mensaje: string;
  autorizo: boolean;
};

const inicial: Postulacion = {
  nombre: "",
  email: "",
  celular: "",
  ciudad: "",
  area: "",
  experiencia: "",
  cv: "",
  mensaje: "",
  autorizo: false,
};

type Estado = "idle" | "enviando" | "enviado" | "error";

function TrabajaConNosotros() {
  const [form, setForm] = useState<Postulacion>(inicial);
  const [archivo, setArchivo] = useState<File | null>(null);
  const [estado, setEstado] = useState<Estado>("idle");
  const [aviso, setAviso] = useState("");

  const cambiar = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const valor =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    setForm({ ...form, [name]: valor });
    setAviso("");
    if (estado === "error") setEstado("idle");
  };

  const elegirArchivo = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    if (f && f.size > MAX_MB * 1024 * 1024) {
      setAviso(`El archivo pesa más de ${MAX_MB} MB.`);
      e.target.value = "";
      setArchivo(null);
      return;
    }
    setAviso("");
    setArchivo(f);
  };

  const enviar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const bot = (e.currentTarget.elements.namedItem("botcheck") as HTMLInputElement)
      ?.checked;
    if (bot) return;

    if (!form.cv && !archivo) {
      setAviso(
        ADJUNTAR_CV
          ? "Adjunta tu CV o pega un enlace a él."
          : "Pega el enlace a tu CV (Google Drive, OneDrive o LinkedIn)."
      );
      return;
    }

    setEstado("enviando");

    const datos = new FormData();
    datos.append("access_key", WEB3FORMS_KEY);
    datos.append("subject", `Postulación web - ${form.area} - ${form.nombre}`);
    datos.append("from_name", "Web PSV Constructores - Postulaciones");
    datos.append("replyto", form.email);
    datos.append("Nombre", form.nombre);
    datos.append("Email", form.email);
    datos.append("Celular", form.celular);
    datos.append("Ciudad", form.ciudad || "No indicada");
    datos.append("Área de interés", form.area);
    datos.append("Experiencia", form.experiencia);
    datos.append("Enlace al CV", form.cv || "Adjunto");
    datos.append("Mensaje", form.mensaje || "Sin mensaje");
    if (ADJUNTAR_CV && archivo) datos.append("attachment", archivo);

    try {
      const r = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: datos,
      });
      const resultado = await r.json();
      if (resultado.success) {
        setEstado("enviado");
        setForm(inicial);
        setArchivo(null);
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

      <section className="tcn" id="trabaja">
        <div className="tcn-container tcn-grid">
          {/* Panel izquierdo */}
          <aside className="tcn-panel">
            <p className="tcn-kicker">Trabaja con nosotros</p>
            <h2>Construye tu carrera en PSV</h2>
            <p className="tcn-intro">
              Buscamos personas comprometidas que quieran crecer con nosotros.
              Déjanos tus datos y te contactaremos cuando haya una vacante para ti.
            </p>

            <ul className="tcn-razones">
              {razones.map((r) => (
                <li key={r.titulo}>
                  <span className="tcn-check" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  <div>
                    <strong>{r.titulo}</strong>
                    <p>{r.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          {/* Formulario */}
          <div className="tcn-card">
            {estado === "enviado" ? (
              <div className="tcn-exito" role="status">
                <span className="tcn-exito-icono">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <h3>¡Postulación enviada!</h3>
                <p>
                  Gracias por tu interés en PSV. Revisaremos tu perfil y te
                  contactaremos si encaja con alguna vacante.
                </p>
                <button type="button" className="tcn-boton" onClick={() => setEstado("idle")}>
                  Enviar otra postulación
                </button>
              </div>
            ) : (
              <>
                <div className="tcn-card-header">
                  <h3>Envía tu postulación</h3>
                  <p>Los campos con * son obligatorios.</p>
                </div>

                <form className="tcn-form" onSubmit={enviar}>
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="tcn-oculto"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                  />

                  <div className="tcn-campo">
                    <label htmlFor="tcn-nombre">Nombres y apellidos *</label>
                    <input id="tcn-nombre" name="nombre" type="text" autoComplete="name"
                      required value={form.nombre} onChange={cambiar} />
                  </div>

                  <div className="tcn-campo">
                    <label htmlFor="tcn-email">Correo electrónico *</label>
                    <input id="tcn-email" name="email" type="email" autoComplete="email"
                      required value={form.email} onChange={cambiar} />
                  </div>

                  <div className="tcn-campo">
                    <label htmlFor="tcn-celular">Celular *</label>
                    <input id="tcn-celular" name="celular" type="tel" autoComplete="tel"
                      inputMode="tel" required value={form.celular} onChange={cambiar} />
                  </div>

                  <div className="tcn-campo">
                    <label htmlFor="tcn-ciudad">Ciudad de residencia</label>
                    <input id="tcn-ciudad" name="ciudad" type="text"
                      value={form.ciudad} onChange={cambiar} />
                  </div>

                  <fieldset className="tcn-full tcn-areas">
                    <legend>Área de interés *</legend>
                    <div className="tcn-chips">
                      {areas.map((a) => (
                        <label key={a} className={`tcn-chip ${form.area === a ? "is-active" : ""}`}>
                          <input type="radio" name="area" value={a} required
                            checked={form.area === a} onChange={cambiar} />
                          {a}
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="tcn-campo tcn-full">
                    <label htmlFor="tcn-experiencia">Años de experiencia *</label>
                    <select id="tcn-experiencia" name="experiencia" required
                      value={form.experiencia} onChange={cambiar}>
                      <option value="" disabled>Elige una opción</option>
                      {experiencias.map((x) => (
                        <option key={x} value={x}>{x}</option>
                      ))}
                    </select>
                  </div>

                  <div className="tcn-campo tcn-full">
                    <label htmlFor="tcn-cv">
                      Enlace a tu CV {ADJUNTAR_CV ? "" : "*"}
                    </label>
                    <input id="tcn-cv" name="cv" type="url"
                      placeholder="https://drive.google.com/… o tu perfil de LinkedIn"
                      value={form.cv} onChange={cambiar} />
                    <small>Súbelo a Google Drive u OneDrive y pega aquí el enlace (con acceso para ver).</small>
                  </div>

                  {ADJUNTAR_CV && (
                    <div className="tcn-campo tcn-full">
                      <label htmlFor="tcn-archivo">O adjunta tu CV (PDF o Word, máx. {MAX_MB} MB)</label>
                      <input id="tcn-archivo" type="file"
                        accept=".pdf,.doc,.docx" onChange={elegirArchivo} />
                    </div>
                  )}

                  <div className="tcn-campo tcn-full">
                    <label htmlFor="tcn-mensaje">Cuéntanos sobre ti</label>
                    <textarea id="tcn-mensaje" name="mensaje" rows={4}
                      placeholder="Tu formación, el puesto que te interesa, disponibilidad para viajar…"
                      value={form.mensaje} onChange={cambiar} />
                  </div>

                  <label className="tcn-full tcn-autorizo">
                    <input type="checkbox" name="autorizo" required
                      checked={form.autorizo} onChange={cambiar} />
                    Autorizo a PSV Constructores a usar mis datos para procesos de selección.
                  </label>

                  <div className="tcn-full tcn-acciones">
                    <button type="submit" className="tcn-boton" disabled={estado === "enviando"}>
                      {estado === "enviando" ? "Enviando..." : "Enviar postulación"}
                    </button>
                    {aviso && <p className="tcn-error" role="alert">{aviso}</p>}
                    {estado === "error" && (
                      <p className="tcn-error" role="alert">
                        No pudimos enviar tu postulación. Inténtalo de nuevo.
                      </p>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* Paleta oficial PSV: #C0D3E9 #4F8CB9 #354080 #253C7F #777776 #F4F4F4 */
const estilos = `
.tcn {
  padding: clamp(64px, 8vw, 100px) 0;
  background: #F4F4F4;
  font-family: "Barlow", "Helvetica Neue", Arial, sans-serif;
  color: #777776;
}

.tcn *, .tcn *::before, .tcn *::after { box-sizing: border-box; }

.tcn-container {
  max-width: 1240px;
  margin: 0 auto;
  padding: 0 clamp(20px, 5vw, 56px);
}

.tcn-grid {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
  box-shadow: 0 30px 70px rgba(37, 60, 127, 0.16);
}

/* Panel */
.tcn-panel {
  position: relative;
  padding: clamp(32px, 4vw, 52px);
  background: linear-gradient(160deg, #354080, #253C7F);
  color: #FFFFFF;
  overflow: hidden;
}

.tcn-panel::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 6px;
  background: linear-gradient(90deg, #C0D3E9 0%, #4F8CB9 28.92%, #354080 68.11%, #253C7F 95.94%);
}

.tcn-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 14px;
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #C0D3E9;
}

.tcn-kicker::before {
  content: "";
  width: 32px;
  height: 2px;
  background: #4F8CB9;
}

.tcn-panel h2 {
  margin: 0 0 16px;
  font-family: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  font-weight: 700;
  font-size: clamp(2rem, 3.4vw, 2.6rem);
  line-height: 1;
  color: #FFFFFF;
}

.tcn-intro {
  margin: 0 0 32px;
  line-height: 1.6;
  color: #C0D3E9;
}

.tcn-razones {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tcn-razones li {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.tcn-check {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #4F8CB9;
}

.tcn-check svg {
  width: 16px;
  height: 16px;
  fill: none;
  stroke: #FFFFFF;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tcn-razones strong {
  display: block;
  margin-bottom: 4px;
  font-size: 1.05rem;
  color: #FFFFFF;
}

.tcn-razones p {
  margin: 0;
  line-height: 1.5;
  color: #C0D3E9;
}

/* Tarjeta del formulario */
.tcn-card {
  padding: clamp(32px, 4vw, 52px);
  background: #FFFFFF;
}

.tcn-card-header { margin-bottom: 28px; }

.tcn-card-header h3,
.tcn-exito h3 {
  margin: 0 0 6px;
  font-family: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  font-weight: 700;
  font-size: clamp(1.9rem, 3vw, 2.4rem);
  line-height: 1;
  color: #253C7F;
}

.tcn-card-header p {
  margin: 0;
  font-size: 0.9rem;
}

.tcn-form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px 18px;
}

.tcn-full { grid-column: 1 / -1; }
.tcn-oculto { display: none; }

.tcn-campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tcn-campo label,
.tcn-areas legend {
  font-size: 0.92rem;
  font-weight: 600;
  color: #253C7F;
}

.tcn-campo input,
.tcn-campo select,
.tcn-campo textarea {
  width: 100%;
  padding: 13px 15px;
  border: 1.5px solid #C0D3E9;
  border-radius: 2px;
  background: #FFFFFF;
  font: inherit;
  font-size: 1rem;
  color: #253C7F;
  transition: border-color 160ms ease, box-shadow 160ms ease;
}

.tcn-campo textarea { resize: vertical; min-height: 110px; }

.tcn-campo input:focus,
.tcn-campo select:focus,
.tcn-campo textarea:focus {
  outline: none;
  border-color: #253C7F;
  box-shadow: 0 0 0 3px rgba(79, 140, 185, 0.25);
}

.tcn-campo small {
  font-size: 0.82rem;
  color: #777776;
}

/* Chips de área */
.tcn-areas { margin: 0; padding: 0; border: 0; }
.tcn-areas legend { margin-bottom: 12px; padding: 0; }

.tcn-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.tcn-chip {
  position: relative;
  display: inline-flex;
  align-items: center;
  min-height: 42px;
  padding: 0 16px;
  border: 1.5px solid #C0D3E9;
  border-radius: 2px;
  background: #FFFFFF;
  font-weight: 500;
  font-size: 0.95rem;
  color: #253C7F;
  cursor: pointer;
  transition: border-color 160ms ease, background 160ms ease, color 160ms ease;
}

.tcn-chip input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}

.tcn-chip:hover { border-color: #4F8CB9; }

.tcn-chip.is-active {
  border-color: #253C7F;
  background: #253C7F;
  color: #FFFFFF;
}

.tcn-chip:has(input:focus-visible) {
  outline: 3px solid #4F8CB9;
  outline-offset: 2px;
}

/* Autorización y botón */
.tcn-autorizo {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 0.95rem;
  line-height: 1.5;
  cursor: pointer;
}

.tcn-autorizo input {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: #253C7F;
}

.tcn-acciones {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 22px;
}

.tcn-boton {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 52px;
  padding: 0 36px;
  border: 0;
  border-radius: 2px;
  background: #253C7F;
  color: #FFFFFF;
  font: inherit;
  font-weight: 600;
  font-size: 1.05rem;
  cursor: pointer;
  transition: background 180ms ease;
}

.tcn-boton:hover { background: #4F8CB9; }
.tcn-boton:disabled { opacity: 0.7; cursor: wait; }

.tcn-boton:focus-visible {
  outline: 3px solid #4F8CB9;
  outline-offset: 3px;
}

.tcn-error {
  margin: 0;
  font-weight: 600;
  color: #253C7F;
}

/* Éxito */
.tcn-exito {
  padding: 40px 0;
  text-align: center;
}

.tcn-exito-icono {
  display: inline-grid;
  place-items: center;
  width: 70px;
  height: 70px;
  margin-bottom: 22px;
  border-radius: 50%;
  background: #253C7F;
}

.tcn-exito-icono svg {
  width: 34px;
  height: 34px;
  fill: none;
  stroke: #FFFFFF;
  stroke-width: 2.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.tcn-exito p {
  max-width: 42ch;
  margin: 10px auto 28px;
  line-height: 1.6;
}

/* Responsive */
@media (max-width: 960px) {
  .tcn-grid { grid-template-columns: 1fr; }
}

@media (max-width: 560px) {
  .tcn-form { grid-template-columns: 1fr; }
  .tcn-chip { flex: 1 1 100%; }
}
`;

export default TrabajaConNosotros;