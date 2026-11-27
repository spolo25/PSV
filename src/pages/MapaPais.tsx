import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { Link } from "react-router-dom";
import { idiomaActual } from "../components/SelectorIdioma";
import "./MapaPais.css";

const EN = idiomaActual() === "en";

const t = EN
  ? {
      kicker: "PSV presence",
      obras: "projects completed",
      cerrar: "Close map",
      cargando: "Loading map…",
      error: "The map for this country could not be loaded.",
      instruccion: "Hover over the map or tap an area to see its name.",
      ver: "View projects in",
    }
  : {
      kicker: "Presencia PSV",
      obras: "obras ejecutadas",
      cerrar: "Cerrar mapa",
      cargando: "Cargando mapa…",
      error: "No se pudo cargar el mapa de este país.",
      instruccion: "Pasa el mouse por el mapa o toca una zona para ver su nombre.",
      ver: "Ver proyectos en",
    };

// Cómo se llaman las divisiones de cada país
const DIVISIONES: Record<string, { es: [string, string]; en: [string, string] }> = {
  peru: { es: ["Departamento", "departamentos"], en: ["Department", "departments"] },
  ecuador: { es: ["Provincia", "provincias"], en: ["Province", "provinces"] },
  colombia: { es: ["Departamento", "departamentos"], en: ["Department", "departments"] },
  chile: { es: ["Región", "regiones"], en: ["Region", "regions"] },
};

// Tonos de azul PSV para distinguir zonas vecinas
const TONOS = ["#6aa3cc", "#5590bd", "#4a86b4", "#3c76a5"];
const COLOR_ACTIVO = "#253c7f";

const ANCHO = 600;

const cache: Record<string, FeatureCollection> = {};

type Props = {
  nombre: string;
  archivo: string;
  obras: number;
  alCerrar: () => void;
};

function MapaPais({ nombre, archivo, obras, alCerrar }: Props) {
  const [datos, setDatos] = useState<FeatureCollection | null>(cache[archivo] ?? null);
  const [error, setError] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [seleccion, setSeleccion] = useState<string | null>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);

  const division = DIVISIONES[archivo] ?? DIVISIONES.peru;
  const [singular, plural] = EN ? division.en : division.es;

  // Cargar el mapa del país
  useEffect(() => {
    if (cache[archivo]) return;
    let activo = true;

    (async () => {
      try {
        const r = await fetch(`/mapas/${archivo}.json`);
        if (!r.ok) throw new Error("No encontrado");
        const mapa = (await r.json()) as FeatureCollection;
        cache[archivo] = mapa;
        if (activo) setDatos(mapa);
      } catch {
        if (activo) setError(true);
      }
    })();

    return () => {
      activo = false;
    };
  }, [archivo]);

  // Bloquear el scroll de la página, cerrar con Esc y enfocar el botón cerrar
  useEffect(() => {
    const overflowAntes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cerrarRef.current?.focus();

    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") alCerrar();
    };
    window.addEventListener("keydown", alPresionar);

    return () => {
      document.body.style.overflow = overflowAntes;
      window.removeEventListener("keydown", alPresionar);
    };
  }, [alCerrar]);

  // Proyección ajustada a la forma del país
  const vista = useMemo(() => {
    if (!datos) return null;
    const prueba = geoMercator().fitWidth(ANCHO - 40, datos);
    const [[, y0], [, y1]] = geoPath(prueba).bounds(datos);
    const alto = Math.round(Math.min(1100, Math.max(460, y1 - y0 + 40)));
    const proyeccion = geoMercator().fitExtent(
      [
        [20, 20],
        [ANCHO - 20, alto - 20],
      ],
      datos
    );
    const path = geoPath(proyeccion);

    // Nombres sobre el mapa: solo en zonas con espacio suficiente
    const etiquetas = datos.features
      .map((f) => ({
        nombre: String(f.properties?.name ?? ""),
        centro: path.centroid(f),
        area: path.area(f),
      }))
      .filter((e) => e.area > 900 && Number.isFinite(e.centro[0]));

    return { proyeccion, alto, etiquetas };
  }, [datos]);

  const info = hover ?? seleccion;

  return createPortal(
    <div className="mp-fondo" onClick={alCerrar} translate="no">
      <div
        className="mp-dialogo"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mp-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          ref={cerrarRef}
          className="mp-cerrar"
          onClick={alCerrar}
          aria-label={t.cerrar}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        {/* MAPA */}
        <div className="mp-mapa">
          {!datos && !error && <p className="mp-estado">{t.cargando}</p>}
          {error && <p className="mp-estado">{t.error}</p>}

          {datos && vista && (
            <ComposableMap
              projection={vista.proyeccion as never}
              width={ANCHO}
              height={vista.alto}
              className="mp-svg"
            >
              <g className="mp-entrada">
                <Geographies geography={datos}>
                  {({ geographies }) =>
                    geographies.map((geo, i) => {
                      const zona = String(geo.properties?.name ?? "");
                      const color = TONOS[i % TONOS.length];
                      const activa = hover === zona || seleccion === zona;

                      return (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          className="mp-zona"
                          onMouseEnter={() => setHover(zona)}
                          onMouseLeave={() => setHover(null)}
                          onClick={() => setSeleccion((s) => (s === zona ? null : zona))}
                          style={{
                            default: { fill: activa ? COLOR_ACTIVO : color, outline: "none" },
                            hover: { fill: COLOR_ACTIVO, outline: "none" },
                            pressed: { fill: "#1b2c5e", outline: "none" },
                          }}
                        />
                      );
                    })
                  }
                </Geographies>

                {/* Nombres de los departamentos sobre el mapa */}
                <g className="mp-etiquetas" aria-hidden="true">
                  {vista.etiquetas.map((e) => (
                    <text
                      key={e.nombre}
                      x={e.centro[0]}
                      y={e.centro[1]}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className={hover === e.nombre || seleccion === e.nombre ? "is-activa" : ""}
                    >
                      {e.nombre}
                    </text>
                  ))}
                </g>
              </g>
            </ComposableMap>
          )}
        </div>

        {/* PANEL */}
        <aside className="mp-panel">
          <span className="mp-kicker">{t.kicker}</span>
          <h2 id="mp-titulo" className="mp-titulo">
            {nombre}
          </h2>

          <div className="mp-obras">
            <span className="mp-obras-num">{obras}</span>
            <span>{t.obras}</span>
          </div>

          <div className="mp-info" aria-live="polite">
            {info ? (
              <>
                <span className="mp-info-tipo">{singular}</span>
                <strong className="mp-info-nombre">{info}</strong>
              </>
            ) : (
              <p className="mp-info-ayuda">{t.instruccion}</p>
            )}
          </div>

          {datos && (
            <p className="mp-total">
              {datos.features.length} {plural}
            </p>
          )}

          <Link to="/proyectos" className="mp-link" onClick={alCerrar}>
            {t.ver} {nombre}
          </Link>
        </aside>
      </div>
    </div>,
    document.body
  );
}

export default MapaPais;