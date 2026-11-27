import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import SelectorIdioma, { idiomaActual } from "./SelectorIdioma";
import "./Header.css";

const links = [
  { es: "INICIO", en: "HOME", to: "/" },
  { es: "NOSOTROS", en: "ABOUT US", to: "/nosotros" },
  { es: "SOLUCIONES", en: "SOLUTIONS", to: "/soluciones" },
  { es: "PROYECTOS", en: "PROJECTS", to: "/proyectos" },
  { es: "PUBLICACIONES", en: "PUBLICATIONS", to: "/publicaciones" },
  { es: "LÍNEA ÉTICA", en: "ETHICS LINE", to: "/linea-etica" },
];

function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const location = useLocation();
  const en = idiomaActual() === "en";

  // Cerrar el menú del celular al cambiar de página
  useEffect(() => {
    setMenuAbierto(false);
  }, [location.pathname]);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo" translate="no">
          <img src="/logopsv.png" alt="PSV Constructores" />
        </Link>

        <nav
          id="menu-principal"
          className={`nav ${menuAbierto ? "is-open" : ""}`}
          aria-label={en ? "Main menu" : "Menú principal"}
          translate="no"
        >
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {en ? link.en : link.es}
            </NavLink>
          ))}

          <NavLink
            to="/contactanos"
            className={({ isActive }) =>
              isActive ? "nav-etica active" : "nav-etica"
            }
          >
            {en ? "CONTACT US: +51 1 372 1145" : "CONTÁCTANOS: (01) 372 1145"}
          </NavLink>

          <SelectorIdioma />
        </nav>

        <button
          type="button"
          className="menu-button"
          translate="no"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          aria-label={
            menuAbierto
              ? en ? "Close menu" : "Cerrar menú"
              : en ? "Open menu" : "Abrir menú"
          }
        >
          {menuAbierto ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export default Header;