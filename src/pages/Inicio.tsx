import { useEffect, useMemo, useRef, useState } from "react";
import type { MouseEvent, ReactNode, SyntheticEvent } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";
import worldAtlas from "world-atlas/countries-110m.json";
import { feature } from "topojson-client";

import type {
  Topology,
  GeometryCollection,
} from "topojson-specification";
import { geoMercator, geoPath } from "d3-geo";
import type { FeatureCollection } from "geojson";
import { Link } from "react-router-dom";

import Soluciones from "./Soluciones";
import Contacto from "./Contacto";
import Clientes from "./Clientes";
import { MAPAS } from "./mapasDepartamentos";
import { idiomaActual } from "../components/SelectorIdioma";
import "./Inicio.css";
import "./MapaZoom.css";

// Idioma elegido en el selector ES | EN
const EN = idiomaActual() === "en";

// Convertir TopoJSON a GeoJSON para el mapa
const topology = worldAtlas as unknown as Topology;

const worldGeoJSON = feature(
  topology,
  topology.objects.countries as GeometryCollection
);

// Video de portada
const VIDEO_PORTADA = "/videos/webvideo.mp4";

/* ------------------------------------------------------------------ */
/* Fotos de proyectos en Perú (rotan en la tarjeta del mapa)           */
/* ------------------------------------------------------------------ */

// Carpeta donde están las carpetas de cada proyecto (dentro de /public)
// Ej.: public/proyectos/pit-spcc-cuajone-2022/1.jpg → "/proyectos"
const CARPETA_FOTOS = "/proyectos";

// 👉 Solo proyectos en Perú. Agrega o quita carpetas aquí.
const PROYECTOS_PERU = [
  "hincados-bayovar-pacasmayo-2023",
  "hincados-mall-aventura-iquitos-2022",
  "micropilotes-represa-arin-2023",
  "pda-spcc-cuajone-2022",
  "pit-spcc-cuajone-2022",
  "preexcavados-ie-inmaculada-2026",
  "preexcavados-sauce-tarapoto-2026",
  "tablestacas-defensa-rio-piura-2021",
  "tablestacas-sauce-tarapoto-2026",
];

// Primero la foto 1 de cada proyecto, luego la 2, luego la 3,
// así nunca salen juntas dos fotos del mismo proyecto
const FOTOS_PERU = [1, 2, 3].flatMap((n) =>
  PROYECTOS_PERU.map((p) => `${CARPETA_FOTOS}/${p}/${n}.jpg`)
);

// Cada cuánto cambian las fotos (en milisegundos)
const CAMBIO_MS = 3000;

/* ------------------------------------------------------------------ */
/* Países con presencia de PSV                                         */
/* ------------------------------------------------------------------ */
type Country = {
  name: string;
  nameEn: string;
  mapName: string;
  archivo: string; // nombre del mapa en mapasDepartamentos.ts
  coordinates: [number, number];
  obras: number;
  // 👉 Obras por departamento. El nombre debe ser igual al del mapa
  //    (las tildes y mayúsculas no importan)
  obrasPorZona: Record<string, number>;
  fotos: string[];
};

const countries: Country[] = [
  {
    name: "Perú",
    nameEn: "Peru",
    mapName: "Peru",
    archivo: "peru",
    coordinates: [-75.0152, -9.19],
    obras: 120, // 👉 EJEMPLO: reemplazar con el número real
    obrasPorZona: {
      // 👉 EJEMPLO: reemplazar con los números reales
      Lima: 45,
      Callao: 10,
      Áncash: 18,
      Piura: 15,
      "La Libertad": 12,
      Arequipa: 8,
      Ica: 6,
      Lambayeque: 6,
    },
    fotos: FOTOS_PERU,
  },
  {
    name: "Ecuador",
    nameEn: "Ecuador",
    mapName: "Ecuador",
    archivo: "ecuador",
    coordinates: [-78.1834, -1.8312],
    obras: 8, // 👉 EJEMPLO
    obrasPorZona: { Guayas: 4, Manabí: 2, "El Oro": 2 }, // 👉 EJEMPLO
    fotos: [],
  },
  {
    name: "Colombia",
    nameEn: "Colombia",
    mapName: "Colombia",
    archivo: "colombia",
    coordinates: [-74.2973, 4.5709],
    obras: 6, // 👉 EJEMPLO
    obrasPorZona: { Bolívar: 3, Atlántico: 2, Magdalena: 1 }, // 👉 EJEMPLO
    fotos: [],
  },
  {
    name: "Chile",
    nameEn: "Chile",
    mapName: "Chile",
    archivo: "chile",
    coordinates: [-71.543, -35.6751],
    obras: 10, // 👉 EJEMPLO
    obrasPorZona: { Antofagasta: 4, Valparaíso: 3, "Metropolitana de Santiago": 3 }, // 👉 EJEMPLO
    fotos: [],
  },
];

const nombrePais = (c: Country) => (EN ? c.nameEn : c.name);

// Cómo se llaman las divisiones de cada país
const DIVISIONES: Record<string, { es: [string, string]; en: [string, string] }> = {
  peru: { es: ["Departamento", "Departamentos"], en: ["Department", "Departments"] },
  ecuador: { es: ["Provincia", "Provincias"], en: ["Province", "Provinces"] },
  colombia: { es: ["Departamento", "Departamentos"], en: ["Department", "Departments"] },
  chile: { es: ["Región", "Regiones"], en: ["Region", "Regions"] },
};

// Compara nombres sin importar tildes ni mayúsculas
const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

const obrasEn = (c: Country, zona: string) => {
  const clave = Object.keys(c.obrasPorZona).find(
    (k) => normalizar(k) === normalizar(zona)
  );
  return clave ? c.obrasPorZona[clave] : 0;
};

// Paleta oficial PSV (Gradiente A y Gradiente G)
const PALETA = {
  celesteClaro: "#C0D3E9",
  celeste: "#4F8CB9",
  azulMedio: "#354080",
  azul: "#253C7F",
  gris: "#575756",        // 👈 antes "#777776"
  grisClaro: "#F4F4F4",
};

// Escala de obras con el Gradiente A oficial (mismas posiciones del manual)
const ESCALA_A: [number, [number, number, number]][] = [
  [0, [192, 211, 233]], // #C0D3E9
  [0.2892, [79, 140, 185]], // #4F8CB9
  [0.6811, [53, 64, 128]], // #354080
  [0.9594, [37, 60, 127]], // #253C7F
];

const SIN_OBRAS = PALETA.grisClaro;

function colorObras(n: number, max: number) {
  if (!n) return SIN_OBRAS;
  const t = 0.2 + 0.8 * Math.min(1, n / max);
  for (let i = 1; i < ESCALA_A.length; i++) {
    const [p1, c1] = ESCALA_A[i];
    const [p0, c0] = ESCALA_A[i - 1];
    if (t <= p1 || i === ESCALA_A.length - 1) {
      const f = Math.min(1, Math.max(0, (t - p0) / (p1 - p0)));
      const rgb = c0.map((v, j) => Math.round(v + (c1[j] - v) * f));
      return `rgb(${rgb.join(",")})`;
    }
  }
  return PALETA.azul;
}

const COLOR_HOVER = PALETA.gris;

const southAmericanCountries = [
  "Colombia", "Ecuador", "Peru", "Chile", "Brazil", "Bolivia", "Argentina",
  "Venezuela", "Guyana", "Suriname", "French Guiana", "Paraguay", "Uruguay",
];

// ---- Mapa ajustado a Sudamérica completa ----
const MAP_WIDTH = 700;
const MAP_HEIGHT = 1000;

const southAmericaGeo: FeatureCollection = {
  type: "FeatureCollection",
  features: worldGeoJSON.features.filter((f) =>
    southAmericanCountries.includes(
      String((f.properties as { name?: string } | null)?.name ?? "")
    )
  ),
};

const mapProjection = geoMercator().fitExtent(
  [
    [20, 20],
    [MAP_WIDTH - 20, MAP_HEIGHT - 20],
  ],
  southAmericaGeo
);

const pathMapa = geoPath(mapProjection);

// Cuánto acercar y dónde centrar.
// Si el país es muy alargado (como Chile), se acerca a la zona donde están
// las obras, para que los nombres se lean bien.
function encuadre(c: Country, zonas?: FeatureCollection | null) {
  const f = southAmericaGeo.features.find(
    (ft) => String(ft.properties?.name ?? "") === c.mapName
  );
  if (!f) return null;
  let [[x0, y0], [x1, y1]] = pathMapa.bounds(f);
  const ancho = x1 - x0;
  const alto = y1 - y0;

  if (zonas && alto / ancho > 3) {
    const conObras = zonas.features.filter(
      (z) => obrasEn(c, String(z.properties?.name ?? "")) > 0
    );
    if (conObras.length) {
      let zy0 = Infinity;
      let zy1 = -Infinity;
      conObras.forEach((z) => {
        const [[, a], [, b]] = pathMapa.bounds(z);
        zy0 = Math.min(zy0, a);
        zy1 = Math.max(zy1, b);
      });
      // Mínimo 45 % del alto del país, centrado en las obras
      const minimo = alto * 0.45;
      if (zy1 - zy0 < minimo) {
        const centro = (zy0 + zy1) / 2;
        zy0 = centro - minimo / 2;
        zy1 = centro + minimo / 2;
      }
      y0 = Math.max(y0, zy0);
      y1 = Math.min(y1, zy1);
    }
  }

  const k = Math.min(
    7,
    Math.max(1, 0.74 / Math.max((x1 - x0) / MAP_WIDTH, (y1 - y0) / MAP_HEIGHT))
  );
  return {
    k,
    tx: MAP_WIDTH / 2 - (k * (x0 + x1)) / 2,
    ty: MAP_HEIGHT / 2 - (k * (y0 + y1)) / 2,
  };
}

/* ---------- Textos ---------- */
const t = EN
  ? {
      kicker: "Our presence",
      titulo1: "Discover",
      titulo2: "our experience",
      intro:
        "Over 30 years of experience delivering successful projects across Peru and neighboring Latin American countries.",
      tooltipKicker: "PSV presence",
      obras1: "projects",
      obras2: "completed",
      obrasCorto: "projects",
      hint: "Click to see projects by department",
      verProyectos: "View projects",
      verProyectosEn: "View projects in",
      volver: "Back to map",
      ayuda: "Hover over the map to see projects in each area.",
      sinObras: "No projects recorded yet",
      conObras: "with projects",
      menos: "Fewer",
      mas: "More projects",
      sinObrasLeyenda: "No projects",
      cargando: "Loading map…",
      sinMapa: "Map not found. Check the file mapasDepartamentos.ts.",
      acercar: "Zoom in to",
      sello1: "Proud",
      sello2: "ambassadors:",
      ariaObras: "projects completed",
    }
  : {
      kicker: "Nuestra presencia",
      titulo1: "Conoce",
      titulo2: "nuestra experiencia",
      intro:
        "Más de 30 años de experiencia con proyectos exitosos en el territorio peruano y países hermanos de Latinoamérica.",
      tooltipKicker: "Presencia PSV",
      obras1: "obras",
      obras2: "ejecutadas",
      obrasCorto: "obras",
      hint: "Haz clic para ver las obras por departamento",
      verProyectos: "Ver proyectos",
      verProyectosEn: "Ver proyectos en",
      volver: "Volver al mapa",
      ayuda: "Pasa el mouse por el mapa para ver las obras de cada zona.",
      sinObras: "Sin obras registradas",
      conObras: "con obras",
      menos: "Menos",
      mas: "Más obras",
      sinObrasLeyenda: "Sin obras",
      cargando: "Cargando mapa…",
      sinMapa: "No se encontró el mapa. Revisa el archivo mapasDepartamentos.ts.",
      acercar: "Acercar a",
      sello1: "Orgullosos",
      sello2: "embajadores:",
      ariaObras: "obras ejecutadas",
    };

/* ---------- Íconos ---------- */
const iconos = {
  escudo: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  edificios: (
    <>
      <path d="M3 21h18" />
      <path d="M5 21V9l4-2v14" />
      <path d="M9 21V4l6 3v14" />
      <path d="M15 21V11l4 2v8" />
      <path d="M12 9v1M12 13v1M12 17v1" />
    </>
  ),
  engranaje: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
    </>
  ),
  medalla: (
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M9.5 9l1.8 1.8L15 7.2" />
      <path d="M8.5 14.3 7 22l5-3 5 3-1.5-7.7" />
    </>
  ),
  ruta: (
    <>
      <path d="M18 7.5c0 3.2-4 7-4 7s-4-3.8-4-7a4 4 0 0 1 8 0Z" />
      <circle cx="14" cy="7.5" r="1.3" />
      <circle cx="6" cy="18" r="2" />
      <path d="M8 18h5a3 3 0 0 0 1-5.8" strokeDasharray="2 2.5" />
    </>
  ),
  maquina: (
    <>
      <path d="M2 20h12" />
      <rect x="3" y="14" width="9" height="4" rx="1" />
      <path d="M5 14v-3h4l2 3" />
      <path d="M11 11l5-6 4 3-2 5" />
      <path d="M18 13l2 2" />
    </>
  ),
};

type Punto = { icono: keyof typeof iconos; es: ReactNode; en: ReactNode };

const puntosIzquierda: Punto[] = [
  {
    icono: "escudo",
    es: (
      <>
        <strong>Participación exitosa</strong> en todas las regiones del{" "}
        <strong>Perú</strong> y con experiencia en países vecinos como{" "}
        <strong>Chile, Colombia y Ecuador</strong>.
      </>
    ),
    en: (
      <>
        <strong>A successful track record</strong> across every region of{" "}
        <strong>Peru</strong>, with experience in neighboring countries such as{" "}
        <strong>Chile, Colombia and Ecuador</strong>.
      </>
    ),
  },
  {
    icono: "edificios",
    es: (
      <>
        Somos una <strong>empresa peruana experta en nuestro territorio</strong>,
        con personal capacitado para brindar soluciones en proyectos de
        pilotaje y cimentaciones profundas.
      </>
    ),
    en: (
      <>
        We are a <strong>Peruvian company with deep knowledge of our territory</strong>,
        with trained staff delivering solutions for piling and deep foundation
        projects.
      </>
    ),
  },
  {
    icono: "engranaje",
    es: (
      <>
        Nuestra <strong>cartera de servicios es amplia</strong>: abarcamos
        desde el diseño e ingeniería y la ejecución de los proyectos con
        nuestros equipos, hasta las pruebas de calidad.
      </>
    ),
    en: (
      <>
        We offer a <strong>broad range of services</strong>: from design and
        engineering to project execution with our own equipment, all the way
        to quality testing.
      </>
    ),
  },
];

const puntosDerecha: Punto[] = [
  {
    icono: "medalla",
    es: (
      <>
        Realizamos ensayos a pilotes desde el año 2000 y actualmente contamos
        con un <strong>staff certificado por la PDCA</strong>.
      </>
    ),
    en: (
      <>
        We have been performing pile testing since 2000 and currently have{" "}
        <strong>PDCA-certified staff</strong>.
      </>
    ),
  },
  {
    icono: "ruta",
    es: (
      <>
        Más de 150 proyectos realizados en Perú y Latinoamérica.{" "}
        <strong>Destacamos por nuestra capacidad de acceso</strong> para llegar
        a cada proyecto, donde se encuentre.
      </>
    ),
    en: (
      <>
        Over 150 projects completed in Peru and Latin America.{" "}
        <strong>We stand out for our ability to reach</strong> every project,
        wherever it is.
      </>
    ),
  },
  {
    icono: "maquina",
    es: (
      <>
        <strong>Contamos con maquinaria propia</strong>: equipo moderno,
        reciente, de alta gama y grandes capacidades.
      </>
    ),
    en: (
      <>
        <strong>We own our machinery</strong>: modern, recent, high-end
        equipment with large capacities.
      </>
    ),
  },
];

const estadisticas = [
  { valor: 30, sufijo: "+", es: "años de experiencia", en: "years of experience" },
  { valor: 150, sufijo: "+", es: "proyectos realizados", en: "projects completed" },
  { valor: 4, sufijo: "", es: "países con presencia", en: "countries with presence" },
];

/* ---------- Contador animado (protegido de Google Translate) ---------- */
function Contador({ valor }: { valor: number }) {
  const [numero, setNumero] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNumero(valor);
      return;
    }

    let frame = 0;
    const inicio = performance.now();
    const duracion = 1100;

    const animar = (ahora: number) => {
      const progreso = Math.min((ahora - inicio) / duracion, 1);
      const suave = 1 - Math.pow(1 - progreso, 3);
      setNumero(Math.round(suave * valor));
      if (progreso < 1) frame = requestAnimationFrame(animar);
    };

    frame = requestAnimationFrame(animar);
    return () => cancelAnimationFrame(frame);
  }, [valor]);

  return (
    <span className="notranslate" translate="no">
      {numero}
    </span>
  );
}

/* ---------- Detecta cuando un elemento aparece en pantalla ---------- */
function useVisible<T extends Element>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nodo = ref.current;
    if (!nodo || visible) return;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(nodo);
    return () => observer.disconnect();
  }, [visible]);

  return { ref, visible };
}

/* ---------- Mini galería con fotos que rotan ---------- */
function ocultarSiFalla(e: SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
}

function FotosPais({ fotos }: { fotos: string[] }) {
  const [paso, setPaso] = useState(0);

  // Cambia las fotos cada CAMBIO_MS
  useEffect(() => {
    if (fotos.length <= 3) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setPaso((p) => p + 1), CAMBIO_MS);
    return () => clearInterval(id);
  }, [fotos]);

  // Precarga las siguientes para que no parpadeen
  useEffect(() => {
    if (fotos.length <= 3) return;
    for (let i = 0; i < 3; i++) {
      const img = new Image();
      img.src = fotos[((paso + 1) * 3 + i) % fotos.length];
    }
  }, [paso, fotos]);

  return (
    <div className="mapa-fotos">
      {[0, 1, 2].map((i) => {
        const src = fotos.length ? fotos[(paso * 3 + i) % fotos.length] : undefined;
        return (
          <div className="mapa-foto" key={i}>
            {src && (
              <img
                key={src}
                src={src}
                alt=""
                className="mapa-foto-img"
                onError={ocultarSiFalla}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function ListaPuntos({ puntos, lado }: { puntos: Punto[]; lado: "izq" | "der" }) {
  return (
    <ul className={`exp-col exp-col-${lado}`}>
      {puntos.map((punto) => (
        <li className="exp-item" key={punto.icono}>
          <span className="exp-icono">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {iconos[punto.icono]}
            </svg>
          </span>
          <p>{EN ? punto.en : punto.es}</p>
        </li>
      ))}
    </ul>
  );
}

type Hover = { country: Country; x: number; y: number; ancho: number };
type CapaZonas = { archivo: string; data: FeatureCollection | null; error?: boolean };

function Inicio() {
  const [hover, setHover] = useState<Hover | null>(null);
  const [zoomPais, setZoomPais] = useState<Country | null>(null);
  const [zonas, setZonas] = useState<CapaZonas | null>(null);
  const [zonaHover, setZonaHover] = useState<string | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const cacheMapas = useRef<Record<string, FeatureCollection>>({});
  const { ref: statsRef, visible: statsVisibles } = useVisible<HTMLUListElement>();

  const moverTarjeta = (country: Country, event: MouseEvent<Element>) => {
    if (zoomPais) return; // con el mapa acercado no se muestra la tarjeta
    const caja = mapRef.current?.getBoundingClientRect();
    if (!caja) return;
    setHover({
      country,
      x: event.clientX - caja.left,
      y: event.clientY - caja.top,
      ancho: caja.width,
    });
  };

  // Acercar al país y mostrar sus departamentos
  const acercar = (c: Country) => {
    setHover(null);
    setZonaHover(null);
    setZoomPais(c);

    const topo = MAPAS[c.archivo];
    if (!topo) {
      setZonas({ archivo: c.archivo, data: null, error: true });
      return;
    }

    if (!cacheMapas.current[c.archivo]) {
      const objeto = topo.objects[Object.keys(topo.objects)[0]];
      cacheMapas.current[c.archivo] = feature(topo, objeto) as FeatureCollection;
    }
    setZonas({ archivo: c.archivo, data: cacheMapas.current[c.archivo] });
  };

  const alejar = () => {
    setZoomPais(null);
    setZonaHover(null);
  };

  // Tecla Escape para volver al mapa completo
  useEffect(() => {
    if (!zoomPais) return;
    const alPresionar = (e: KeyboardEvent) => {
      if (e.key === "Escape") alejar();
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [zoomPais]);

  const TARJETA = 300;
  const tarjetaLeft = hover
    ? hover.x + 24 + TARJETA > hover.ancho
      ? hover.x - TARJETA - 24
      : hover.x + 24
    : 0;
  const tarjetaTop = hover ? Math.max(hover.y - 60, 12) : 0;
  const paisActivo = hover?.country.mapName;

  const vista = zoomPais
    ? encuadre(zoomPais, zonas?.archivo === zoomPais.archivo ? zonas.data : null)
    : null;
  const transformacion = vista
    ? `translate(${vista.tx}px, ${vista.ty}px) scale(${vista.k})`
    : "translate(0px, 0px) scale(1)";

  const zonasVisibles =
    !!zoomPais && zonas?.archivo === zoomPais.archivo && !!zonas.data;

  // Nombre y número de obras de cada departamento, en su centro
  const etiquetas = useMemo(() => {
    if (!zoomPais || !zonas?.data || zonas.archivo !== zoomPais.archivo) return [];
    return zonas.data.features
      .map((f) => {
        const nombre = String(f.properties?.name ?? "");
        return {
          nombre,
          obras: obrasEn(zoomPais, nombre),
          centro: pathMapa.centroid(f),
          area: pathMapa.area(f),
        };
      })
      .filter((e) => Number.isFinite(e.centro[0]));
  }, [zoomPais, zonas]);

  const maxObras = zoomPais
    ? Math.max(1, ...Object.values(zoomPais.obrasPorZona))
    : 1;

  const listaObras = zoomPais
    ? Object.entries(zoomPais.obrasPorZona).sort((a, b) => b[1] - a[1])
    : [];

  const division = zoomPais ? DIVISIONES[zoomPais.archivo] ?? DIVISIONES.peru : null;
  const [divSingular, divPlural] = division ? (EN ? division.en : division.es) : ["", ""];

  const k = vista?.k ?? 1;

  // Si dos círculos de obras quedan muy juntos, uno se corre un poco
  // (derecha, izquierda, abajo o arriba) y se une a su región con una línea
  const desplazamientos = useMemo(() => {
    const pos: Record<string, [number, number]> = {};
    const puestos: [number, number][] = [];
    const paso = 26 / k;
    const opciones: [number, number][] = [
      [0, 0],
      [paso, 0],
      [-paso, 0],
      [0, paso],
      [0, -paso],
      [paso, paso],
      [-paso, paso],
    ];
    etiquetas
      .filter((e) => e.obras > 0)
      .sort((a, b) => b.obras - a.obras)
      .forEach((e) => {
        const [cx, cy] = e.centro;
        const libre =
          opciones.find(
            ([dx, dy]) =>
              !puestos.some(
                ([px, py]) => Math.hypot(px - (cx + dx), py - (cy + dy)) < paso
              )
          ) ?? opciones[0];
        puestos.push([cx + libre[0], cy + libre[1]]);
        pos[e.nombre] = libre;
      });
    return pos;
  }, [etiquetas, k]);

  return (
    <main className="inicio-page">
      {/* PORTADA CON VIDEO */}
      <section className="inicio-hero">
        <video
          className="inicio-slide inicio-slide-video is-active"
          src={VIDEO_PORTADA}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      </section>

      {/* PROPUESTA DE VALOR */}
      <section className="propuesta-valor" id="propuesta-valor">
        <div className="propuesta-valor-container">
          <div className="propuesta-valor-header">
            <span className="propuesta-etiqueta">NUESTRO DIFERENCIAL</span>
            <h2>
              NUESTRA <span>PROPUESTA DE VALOR</span>
            </h2>
            <p>
              Integramos experiencia técnica, equipos especializados y
              capacidad operativa para desarrollar soluciones de cimentación
              profunda adaptadas a las exigencias de cada proyecto.
            </p>
          </div>

          <div className="propuesta-valor-grid">
            <article className="propuesta-card">
              <div className="propuesta-numero">01</div>
              <div className="propuesta-card-contenido">
                <h3>CONOCIMIENTO Y EXPERIENCIA</h3>
                <p>
                  Desarrollamos proyectos desde la etapa de diseño e
                  ingeniería hasta la ejecución en obra, con un enfoque
                  técnico orientado a las necesidades de cada cliente.
                </p>
              </div>
            </article>

            <article className="propuesta-card">
              <div className="propuesta-numero">02</div>
              <div className="propuesta-card-contenido">
                <h3>EQUIPOS DE ALTA CAPACIDAD</h3>
                <p>
                  Contamos con maquinaria y equipos especializados para
                  afrontar los requerimientos operativos de proyectos de
                  cimentación profunda.
                </p>
              </div>
            </article>

            <article className="propuesta-card">
              <div className="propuesta-numero">03</div>
              <div className="propuesta-card-contenido">
                <h3>CAPACIDAD DE ACCESO</h3>
                <p>
                  Nuestra experiencia en las distintas condiciones del
                  territorio peruano nos permite plantear soluciones para
                  proyectos en la Costa, Sierra y Selva.
                </p>
              </div>
            </article>

            <article className="propuesta-card">
              <div className="propuesta-numero">04</div>
              <div className="propuesta-card-contenido">
                <h3>ENSAYOS PARA PILOTES</h3>
                <p>
                  Incorporamos capacidades técnicas y equipos especializados
                  para la ejecución de ensayos de pilotes, buscando
                  resultados confiables y entregables oportunos.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <Clientes />

      {/* SOLUCIONES */}
      <Soluciones />

      {/* ============ EXPERIENCIA + MAPA ============ */}
      <section className="exp" id="presencia" translate="no">
        <div className="exp-container">
          {/* Encabezado + contadores */}
          <div className="exp-header">
            <div>
              <p className="exp-kicker">{t.kicker}</p>
              <h2>
                {t.titulo1} <span>{t.titulo2}</span>
              </h2>
              <p className="exp-intro">{t.intro}</p>
            </div>

            <ul className="exp-stats" ref={statsRef}>
              {estadisticas.map((stat) => (
                <li key={stat.es}>
                  <span className="exp-stat-num notranslate" translate="no">
                    <Contador valor={statsVisibles ? stat.valor : 0} />
                    {stat.sufijo}
                  </span>
                  <span className="exp-stat-texto">{EN ? stat.en : stat.es}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Puntos + mapa + puntos */}
          <div className={`exp-grid ${zoomPais ? "is-zoom" : ""}`}>
            {zoomPais ? (
              /* Panel del país acercado: ocupa el lugar de la columna izquierda */
              <aside className="exp-col exp-col-izq mapa-zoom-panel" key={zoomPais.archivo}>
                <button type="button" className="mapa-volver" onClick={alejar}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                  {t.volver}
                </button>

                <span className="mapa-zoom-kicker">{t.tooltipKicker}</span>
                <strong className="mapa-zoom-pais">{nombrePais(zoomPais)}</strong>

                <div className="mapa-zoom-obras">
                  <span className="mapa-zoom-numero">
                    <Contador key={zoomPais.archivo} valor={zoomPais.obras} />
                  </span>
                  <span>
                    {t.obras1}
                    <br />
                    {t.obras2}
                  </span>
                </div>

                {/* Zona bajo el mouse */}
                <div
                  className={`mapa-zoom-info ${zonaHover ? "is-activa" : ""}`}
                  aria-live="polite"
                >
                  {zonas?.error ? (
                    <p className="mapa-zoom-ayuda is-error">{t.sinMapa}</p>
                  ) : !zonasVisibles ? (
                    <p className="mapa-zoom-ayuda">{t.cargando}</p>
                  ) : zonaHover ? (
                    <>
                      <span className="mapa-zoom-tipo">{divSingular}</span>
                      <strong className="mapa-zoom-zona">{zonaHover}</strong>
                      <span className="mapa-zoom-zona-obras">
                        {obrasEn(zoomPais, zonaHover) > 0
                          ? `${obrasEn(zoomPais, zonaHover)} ${t.obrasCorto}`
                          : t.sinObras}
                      </span>
                    </>
                  ) : (
                    <p className="mapa-zoom-ayuda">{t.ayuda}</p>
                  )}
                </div>

                {/* Leyenda de colores */}
                <div className="mapa-zoom-leyenda" aria-hidden="true">
                  <span className="mapa-zoom-leyenda-sin">
                    <i style={{ background: SIN_OBRAS }} />
                    {t.sinObrasLeyenda}
                  </span>
                  <span className="mapa-zoom-leyenda-escala">
                    {t.menos}
                    <i
                      style={{
                        background: `linear-gradient(90deg, ${colorObras(1, 1e9)}, ${colorObras(
                          1,
                          1
                        )})`,
                      }}
                    />
                    {t.mas}
                  </span>
                </div>

                {/* Lista de departamentos con obras, con barra */}
                {listaObras.length > 0 && (
                  <>
                    <span className="mapa-zoom-lista-titulo">
                      {divPlural} {t.conObras}
                    </span>
                    <ul className="mapa-zoom-lista">
                      {listaObras.map(([zona, n]) => (
                        <li key={zona}>
                          <button
                            type="button"
                            className={
                              zonaHover && normalizar(zonaHover) === normalizar(zona)
                                ? "is-activa"
                                : ""
                            }
                            onMouseEnter={() => setZonaHover(zona)}
                            onMouseLeave={() => setZonaHover(null)}
                            onFocus={() => setZonaHover(zona)}
                            onBlur={() => setZonaHover(null)}
                          >
                            <span className="mapa-zoom-lista-fila">
                              <span className="mapa-zoom-lista-nombre">{zona}</span>
                              <span className="mapa-zoom-lista-num">{n}</span>
                            </span>
                            <span className="mapa-zoom-barra">
                              <span
                                style={{
                                  width: `${(n / maxObras) * 100}%`,
                                  background: colorObras(n, maxObras),
                                }}
                              />
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <Link to="/proyectos" className="mapa-zoom-link">
                  {t.verProyectosEn} {nombrePais(zoomPais)}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </aside>
            ) : (
              <ListaPuntos puntos={puntosIzquierda} lado="izq" />
            )}

            <div className="exp-centro">
              <div className={`exp-mapa ${zoomPais ? "is-zoom" : ""}`} ref={mapRef}>
                <ComposableMap
                  projection={mapProjection as never}
                  width={MAP_WIDTH}
                  height={MAP_HEIGHT}
                  className="inicio-map"
                >
                  {/* Todo lo que está aquí dentro se acerca junto */}
                  <g
                    className={`mapa-zoom ${zoomPais ? "is-zoom" : ""}`}
                    style={{ transform: transformacion }}
                  >
                    {/* Países */}
                    <Geographies geography={southAmericaGeo}>
                      {({ geographies }) =>
                        geographies.map((geo) => {
                          const countryName = String(geo.properties?.name ?? "");
                          const country = countries.find(
                            (item) => item.mapName === countryName
                          );
                          const isActive = paisActivo === countryName;
                          const esZoom = zoomPais?.mapName === countryName;

                          return (
                            <Geography
                              key={geo.rsmKey}
                              geography={geo}
                              tabIndex={country && !zoomPais ? 0 : -1}
                              role={country ? "button" : undefined}
                              aria-label={
                                country
                                  ? `${t.acercar} ${nombrePais(country)}: ${country.obras} ${t.ariaObras}`
                                  : undefined
                              }
                              onClick={() => country && !zoomPais && acercar(country)}
                              onMouseEnter={(e: MouseEvent<SVGPathElement>) =>
                                country && moverTarjeta(country, e)
                              }
                              onMouseMove={(e: MouseEvent<SVGPathElement>) =>
                                country && moverTarjeta(country, e)
                              }
                              onMouseLeave={() => setHover(null)}
                              onKeyDown={(event) => {
                                if (country && !zoomPais && event.key === "Enter") {
                                  acercar(country);
                                }
                              }}
                              className={`inicio-geography ${
                                country ? "is-selectable" : ""
                              } ${isActive ? "is-selected" : ""} ${
                                esZoom ? "is-zoom-pais" : ""
                              }`}
                            />
                          );
                        })
                      }
                    </Geographies>

                    {/* Departamentos del país acercado */}
                    {zonas?.data && zoomPais && (
                      <g className={`mapa-regiones ${zonasVisibles ? "is-visible" : ""}`}>
                        {zonas.data.features.map((f, i) => {
                          const nombre = String(f.properties?.name ?? "");
                          const n = obrasEn(zoomPais, nombre);
                          const activa =
                            zonaHover !== null &&
                            normalizar(zonaHover) === normalizar(nombre);
                          return (
                            <path
                              key={`${nombre}-${i}`}
                              d={pathMapa(f) ?? ""}
                              className={`mapa-region ${activa ? "is-activa" : ""}`}
                              style={{ fill: activa ? COLOR_HOVER : colorObras(n, maxObras) }}
                              onMouseEnter={() => setZonaHover(nombre)}
                              onMouseLeave={() => setZonaHover(null)}
                              onClick={() => setZonaHover(nombre)}
                            />
                          );
                        })}

                        {/* Nombres de los departamentos y círculos con obras */}
                        <g className="mapa-etiquetas" aria-hidden="true">
                          {etiquetas.map((e) => {
                            // Solo se escribe el nombre si el departamento es lo bastante grande
                            const conNombre = e.area * k * k > 1200;
                            const activa =
                              zonaHover !== null &&
                              normalizar(zonaHover) === normalizar(e.nombre);
                            return (
                              <g
                                key={e.nombre}
                                transform={`translate(${e.centro[0]},${e.centro[1]})`}
                                className={activa ? "is-activa" : ""}
                              >
                                {(conNombre || activa) && (
                                  <text
                                    className="mapa-etiqueta-nombre"
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    y={e.obras > 0 ? -12 / k : 0}
                                    style={{ fontSize: `${(activa ? 18 : 15) / k}px` }}
                                  >
                                    {e.nombre.toUpperCase()}
                                  </text>
                                )}
                                {e.obras > 0 &&
                                (desplazamientos[e.nombre]?.[0] || desplazamientos[e.nombre]?.[1]) ? (
                                  <line
                                    className="mapa-burbuja-linea"
                                    x1={0}
                                    y1={0}
                                    x2={desplazamientos[e.nombre][0]}
                                    y2={
                                      desplazamientos[e.nombre][1] +
                                      (conNombre || activa ? 11 / k : 0)
                                    }
                                  />
                                ) : null}
                                {e.obras > 0 && (
                                  <g
                                    className="mapa-burbuja"
                                    transform={`translate(${desplazamientos[e.nombre]?.[0] ?? 0},${
                                      (desplazamientos[e.nombre]?.[1] ?? 0) +
                                      (conNombre || activa ? 11 / k : 0)
                                    })`}
                                  >
                                    <circle r={13 / k} />
                                    <text
                                      textAnchor="middle"
                                      dominantBaseline="central"
                                      style={{ fontSize: `${14 / k}px` }}
                                    >
                                      {e.obras}
                                    </text>
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </g>
                      </g>
                    )}

                    {/* Puntos y nombres de los países */}
                    <g className="mapa-marcadores">
                      {countries.map((country) => {
                        const isActive = paisActivo === country.mapName;
                        return (
                          <Marker
                            key={country.name}
                            coordinates={country.coordinates}
                            onClick={() => !zoomPais && acercar(country)}
                            onMouseEnter={(e: MouseEvent<SVGGElement>) =>
                              moverTarjeta(country, e)
                            }
                            onMouseMove={(e: MouseEvent<SVGGElement>) =>
                              moverTarjeta(country, e)
                            }
                            onMouseLeave={() => setHover(null)}
                            className="inicio-map-marker-group"
                          >
                            {isActive && <circle r={9} className="inicio-marker-pulse" />}
                            <circle
                              r={isActive ? 9 : 6}
                              fill={isActive ? "#253C7F" : "#FFFFFF"}
                              stroke="#253C7F"
                              strokeWidth={2.5}
                            />
                            <text
                              textAnchor="middle"
                              y={-16}
                              className={`inicio-map-label ${isActive ? "is-selected" : ""}`}
                            >
                              {nombrePais(country)}
                            </text>
                          </Marker>
                        );
                      })}
                    </g>
                  </g>
                </ComposableMap>

                {/* Tarjeta flotante (solo con el mapa completo) */}
                {hover && !zoomPais && (
                  <div
                    className="mapa-tooltip notranslate"
                    translate="no"
                    style={{ left: tarjetaLeft, top: tarjetaTop, width: TARJETA }}
                    aria-hidden="true"
                  >
                    <div className="mapa-tooltip-header">
                      <span className="mapa-tooltip-kicker">{t.tooltipKicker}</span>
                      <strong>{nombrePais(hover.country)}</strong>
                    </div>

                    <div className="mapa-tooltip-contador">
                      <span className="mapa-numero">
                        <Contador key={hover.country.name} valor={hover.country.obras} />
                      </span>
                      <span className="mapa-numero-texto">
                        {t.obras1}
                        <br />
                        {t.obras2}
                      </span>
                    </div>

                    <FotosPais key={hover.country.name} fotos={hover.country.fotos} />

                    <p className="mapa-tooltip-hint">{t.hint}</p>
                  </div>
                )}
              </div>

              {/* BOTÓN CENTRAL (se oculta al hacer zoom) */}
              {!zoomPais && (
                <Link to="/proyectos" className="exp-boton">
                  <span>{t.verProyectos}</span>
                  <span className="exp-boton-flecha" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </Link>
              )}
            </div>

            {!zoomPais && <ListaPuntos puntos={puntosDerecha} lado="der" />}
          </div>

          {/* Sello Marca Perú */}
          <div className="exp-sello">
            <span>
              {t.sello1}
              <br />
              {t.sello2}
            </span>
            <img src="/peru.png" alt="Marca Perú" onError={ocultarSiFalla} />
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <Contacto />
    </main>
  );
}

export default Inicio;