import { useEffect, useRef, useState } from "react";
import { idiomaActual } from "./SelectorIdioma";

/* ------------------------------------------------------------------ */
/* Contador animado protegido de Google Translate                      */
/* Se puede usar en cualquier parte: <Contador valor={150} sufijo="+" /> */
/* ------------------------------------------------------------------ */
export function Contador({
  valor,
  sufijo = "",
  duracion = 1800,
  className = "",
}: {
  valor: number;
  sufijo?: string;
  duracion?: number;
  className?: string;
}) {
  const [numero, setNumero] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Sin animación para quien la tenga desactivada
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNumero(valor);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observer.disconnect();

        const inicio = performance.now();
        const animar = (ahora: number) => {
          const progreso = Math.min((ahora - inicio) / duracion, 1);
          const suave = 1 - Math.pow(1 - progreso, 3); // frena al final
          setNumero(Math.round(valor * suave));
          if (progreso < 1) frame = requestAnimationFrame(animar);
        };
        frame = requestAnimationFrame(animar);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [valor, duracion]);

  return (
    <span ref={ref} className={`notranslate ${className}`} translate="no">
      {numero}
      {sufijo}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Textos en los dos idiomas                                           */
/* ------------------------------------------------------------------ */
const textos = {
  es: {
    kicker: "Nuestra presencia",
    titulo1: "Conoce",
    titulo2: "nuestra experiencia",
    texto:
      "Más de 30 años de experiencia con proyectos exitosos en el territorio peruano y países hermanos de Latinoamérica.",
    datos: ["Años de experiencia", "Proyectos realizados", "Países con presencia"],
  },
  en: {
    kicker: "Our presence",
    titulo1: "Discover",
    titulo2: "our experience",
    texto:
      "Over 30 years of experience delivering successful projects across Peru and neighboring Latin American countries.",
    datos: ["Years of experience", "Projects completed", "Countries with presence"],
  },
};

const cifras = [
  { valor: 30, sufijo: "+" },
  { valor: 150, sufijo: "+" },
  { valor: 4, sufijo: "" },
];

/* ------------------------------------------------------------------ */
/* Bloque superior de la sección                                       */
/* ------------------------------------------------------------------ */
function Experiencia() {
  const t = textos[idiomaActual()];

  return (
    <>
      <style>{estilos}</style>

      <div className="exp notranslate" translate="no">
        <p className="exp-kicker">{t.kicker}</p>

        <h2 className="exp-titulo">
          <span className="exp-titulo-1">{t.titulo1}</span>
          <span className="exp-titulo-2">{t.titulo2}</span>
        </h2>

        <p className="exp-texto">{t.texto}</p>

        <div className="exp-datos">
          {cifras.map((c, i) => (
            <div className="exp-dato" key={i}>
              <Contador valor={c.valor} sufijo={c.sufijo} className="exp-numero" />
              <span className="exp-etiqueta">{t.datos[i]}</span>
            </div>
          ))}
        </div>

        <hr className="exp-linea" />
      </div>
    </>
  );
}

const estilos = `
.exp {
  max-width: 1240px;
  margin: 0 auto;
  padding: clamp(48px, 7vw, 80px) clamp(20px, 5vw, 56px) 0;
  font-family: "Barlow", "Helvetica Neue", Arial, sans-serif;
}

.exp-kicker {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 0 0 18px;
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #4f8cb9;
}

.exp-kicker::before {
  content: "";
  width: 36px;
  height: 2px;
  background: #4f8cb9;
}

.exp-titulo {
  display: flex;
  flex-direction: column;
  margin: 0 0 22px;
  font-family: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  font-weight: 700;
  font-size: clamp(2.6rem, 6vw, 4.2rem);
  line-height: 1;
}

.exp-titulo-1 { color: #253c7f; }
.exp-titulo-2 { color: #4f8cb9; }

.exp-texto {
  max-width: 520px;
  margin: 0 0 36px;
  font-size: 1.1rem;
  line-height: 1.6;
  color: #4a4f57;
}

/* Los números SIEMPRE van debajo del texto, en cualquier idioma */
.exp-datos {
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
}

.exp-dato {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 clamp(20px, 3vw, 36px) 0 clamp(20px, 2.5vw, 28px);
  border-left: 1px solid #dfe3e8;
}

.exp-numero {
  font-family: "Barlow Condensed", "Arial Narrow", Arial, sans-serif;
  font-weight: 700;
  font-size: clamp(3rem, 6vw, 4.2rem);
  line-height: 0.95;
  color: #253c7f;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.exp-etiqueta {
  font-weight: 600;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #6b7079;
}

.exp-linea {
  margin: clamp(36px, 5vw, 48px) 0 0;
  border: 0;
  border-top: 1px solid #e6e8eb;
}

@media (max-width: 640px) {
  .exp-datos {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .exp-etiqueta {
    font-size: 0.8rem;
  }
}
`;

export default Experiencia;