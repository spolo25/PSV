import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Cada vez que cambia la página, sube al inicio.
// Si el enlace lleva un #ancla (ej. /#presencia), baja a esa sección.
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const destino = document.getElementById(hash.slice(1));
      if (destino) {
        destino.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

export default ScrollToTop;