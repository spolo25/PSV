
import { Link } from "react-router-dom";
import "./HomeSections.css";
import { projects as portfolioProjects } from "../pages/projects";

const solutions = [
  {
    number: "01",
    title: "Cimentaciones profundas",
    description:
      "Soluciones de cimentación mediante pilotes para proyectos que requieren seguridad, estabilidad y precisión técnica.",
    icon: "◈",
  },
  {
    number: "02",
    title: "Ingeniería geotécnica",
    description:
      "Soluciones técnicas para las condiciones del terreno y los requerimientos de cada proyecto.",
    icon: "⌘",
  },
  {
    number: "03",
    title: "Obras portuarias",
    description:
      "Trabajos especializados de infraestructura y cimentación para proyectos vinculados al entorno portuario.",
    icon: "▤",
  },
  {
    number: "04",
    title: "Construcción e infraestructura",
    description:
      "Ejecución de soluciones de ingeniería orientadas a la calidad, la seguridad y el cumplimiento técnico.",
    icon: "⌂",
  },
];

function HomeSections() {
  const featuredProjects = portfolioProjects.slice(0, 3);

  return (
    <>
      {/* NOSOTROS */}
      <section className="psv-about" id="nosotros">
        <div className="psv-container psv-about-grid">
          <div className="psv-about-image">
            <img
              src="/slider/imagen2.jpg"
              alt="Proyecto de ingeniería y construcción"
              loading="lazy"
            />
            <div className="psv-image-label">
              <span>PSV</span>
              <p>Ingeniería que construye confianza</p>
            </div>
          </div>

          <div className="psv-about-content">
            <span className="psv-eyebrow">QUIÉNES SOMOS</span>
            <h2>
              Ingeniería especializada.
              <br />
              <span>Resultados que perduran.</span>
            </h2>
            <p>
              En PSV desarrollamos soluciones de ingeniería y construcción
              orientadas a responder a los desafíos de cada proyecto con
              planificación, conocimiento técnico y compromiso con la calidad.
            </p>
            <p>
              Trabajamos con una visión enfocada en la seguridad, la eficiencia
              y la generación de valor para nuestros clientes.
            </p>

            <Link className="psv-link" to="/#nosotros">
              CONOCE MÁS SOBRE PSV <span>↗</span>
            </Link>

            <div className="psv-about-values">
              <div>
                <strong>01</strong>
                <span>Seguridad</span>
              </div>
              <div>
                <strong>02</strong>
                <span>Calidad</span>
              </div>
              <div>
                <strong>03</strong>
                <span>Compromiso</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOLUCIONES */}
      <section className="psv-solutions" id="soluciones">
        <div className="psv-container">
          <div className="psv-section-heading">
            <div>
              <span className="psv-eyebrow">LO QUE HACEMOS</span>
              <h2>Soluciones para grandes desafíos.</h2>
            </div>
            <p>
              Capacidad técnica y soluciones especializadas para proyectos
              de ingeniería, infraestructura y construcción.
            </p>
          </div>

          <div className="psv-solutions-grid">
            {solutions.map((item) => (
              <article className="psv-solution-card" key={item.number}>
                <div className="psv-solution-top">
                  <span className="psv-solution-icon">{item.icon}</span>
                  <span className="psv-solution-number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link
                  to="/#soluciones"
                  aria-label={`Conocer ${item.title}`}
                >
                  Explorar solución <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROYECTOS DESTACADOS EN INICIO */}
      <section className="psv-projects" id="proyectos">
        <div className="psv-container">
          <div className="psv-section-heading">
            <div>
              <span className="psv-eyebrow">NUESTRA EXPERIENCIA</span>
              <h2>Proyectos que dejan huella.</h2>
            </div>
            <Link className="psv-link" to="/proyectos">
              VER PORTAFOLIO <span>↗</span>
            </Link>
          </div>

          <div className="psv-projects-grid">
            {featuredProjects.map((project) => (
              <article className="psv-project-card" key={project.slug}>
                <Link
                  to={`/proyectos/${project.slug}`}
                  className="psv-project-image"
                  aria-label={`Ver proyecto ${project.title}`}
                >
                  <img
                    src={project.cover}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="psv-project-arrow">↗</span>
                </Link>

                <div className="psv-project-info">
                  <span>{project.category}</span>
                  <h3>
                    <Link to={`/proyectos/${project.slug}`}>
                      {project.title}
                    </Link>
                  </h3>
                  <p>⌖ {project.location}</p>
                </div>
              </article>
            ))}
          </div>

          <p className="psv-projects-note">
            Las referencias, fotografías y participación de PSV deberán
            validarse antes de su publicación definitiva.
          </p>
        </div>
      </section>

      {/* FRANJA CORPORATIVA */}
      <section className="psv-banner">
        <div className="psv-container psv-banner-content">
          <span className="psv-eyebrow">PSV CONSTRUCTORES</span>
          <h2>Los grandes proyectos comienzan con una base sólida.</h2>
          <Link to="/#contactanos" className="psv-button psv-button-light">
            HABLEMOS DE TU PROYECTO <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PUBLICACIONES */}
      <section className="psv-news" id="publicaciones">
        <div className="psv-container">
          <div className="psv-section-heading">
            <div>
              <span className="psv-eyebrow">ACTUALIDAD PSV</span>
              <h2>Noticias y publicaciones.</h2>
            </div>
            <Link className="psv-link" to="/#publicaciones">
              VER PUBLICACIONES <span>↗</span>
            </Link>
          </div>

          <div className="psv-news-grid">
            <article className="psv-news-card psv-news-feature">
              <img
                src="/slider/imagen1.jpg"
                alt="Actividad de ingeniería"
                loading="lazy"
              />
              <div className="psv-news-overlay">
                <span>PROYECTOS</span>
                <h3>Ingeniería especializada para nuevos desafíos.</h3>
                <Link to="/proyectos">Descubrir más ↗</Link>
              </div>
            </article>

            <article className="psv-news-card psv-news-secondary">
              <div className="psv-news-symbol">PSV.</div>
              <div>
                <span>INNOVACIÓN Y DESARROLLO</span>
                <h3>
                  Conocimiento técnico al servicio de la infraestructura.
                </h3>
                <Link to="/#publicaciones">Leer publicación ↗</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="psv-contact" id="contactanos">
        <div className="psv-container psv-contact-grid">
          <div className="psv-contact-copy">
            <span className="psv-eyebrow">CONVERSEMOS</span>
            <h2>¿Tienes un proyecto en mente?</h2>
            <p>
              Cuéntanos sobre tu proyecto y los requerimientos de tu empresa.
              Podemos explorar juntos las soluciones técnicas adecuadas.
            </p>

            <div className="psv-contact-detail">
              <span className="psv-contact-detail-icon">↗</span>
              <div>
                <strong>Proyectos y consultas</strong>
                <p>Envíanos tu solicitud mediante el formulario.</p>
              </div>
            </div>
          </div>

          <form
            className="psv-contact-form"
            onSubmit={(event) => {
              event.preventDefault();

              const form = event.currentTarget;
              const data = new FormData(form);

              const nombre = String(data.get("nombre") ?? "");
              const empresa = String(data.get("empresa") ?? "");
              const correo = String(data.get("correo") ?? "");
              const mensaje = String(data.get("mensaje") ?? "");

              const subject = encodeURIComponent(
                "Consulta desde la web de PSV"
              );
              const body = encodeURIComponent(
                `Nombre: ${nombre}\nEmpresa: ${empresa}\nCorreo: ${correo}\nMensaje: ${mensaje}`
              );

              window.location.href =
                `mailto:REEMPLAZAR-CON-CORREO@empresa.com?subject=${subject}&body=${body}`;
            }}
          >
            <label htmlFor="nombre">Nombre completo</label>
            <input
              id="nombre"
              name="nombre"
              required
              placeholder="Tu nombre"
            />

            <label htmlFor="empresa">Empresa</label>
            <input
              id="empresa"
              name="empresa"
              placeholder="Nombre de tu empresa"
            />

            <label htmlFor="correo">Correo corporativo</label>
            <input
              id="correo"
              name="correo"
              type="email"
              required
              placeholder="nombre@empresa.com"
            />

            <label htmlFor="mensaje">Cuéntanos sobre tu proyecto</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={4}
              required
              placeholder="Describe brevemente lo que necesitas..."
            />

            <button className="psv-button" type="submit">
              ENVIAR CONSULTA <span>↗</span>
            </button>
            <small>
              El envío abre tu aplicación de correo. Reemplaza la dirección
              provisional por el correo oficial de PSV.
            </small>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="psv-footer">
        <div className="psv-container">
          <div className="psv-footer-main">
            <Link className="psv-footer-brand" to="/">
              <img src="/logo.jpg" alt="PSV Constructores" />
              <span>Ingeniería · Construcción · Confianza</span>
            </Link>

            <div className="psv-footer-nav">
              <Link to="/nosotros">Nosotros</Link>
              <Link to="/soluciones">Soluciones</Link>
              <Link to="/proyectos">Proyectos</Link>
              <Link to="/publicaciones">Publicaciones</Link>
              <Link to="/contactanos">Contáctanos</Link>
            </div>
          </div>

          <div className="psv-footer-bottom">
            <span>© {new Date().getFullYear()} PSV Constructores.</span>
            <span>Ingeniería orientada al futuro.</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default HomeSections;
