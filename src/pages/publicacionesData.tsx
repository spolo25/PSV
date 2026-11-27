import type { ReactNode } from "react";
import { idiomaActual } from "../components/SelectorIdioma";

export const EN = idiomaActual() === "en";

/* ------------------------------------------------------------------ */
/* CATEGORÍAS                                                          */
/* ------------------------------------------------------------------ */
export type Categoria = "logros" | "sgi" | "talento";

export const CATEGORIAS: { id: Categoria; es: string; en: string }[] = [
  { id: "logros", es: "Logros y celebraciones", en: "Achievements" },
  { id: "sgi", es: "Noticias SGI", en: "SGI news" },
  { id: "talento", es: "Talento PSV", en: "PSV talent" },
];

/* ------------------------------------------------------------------ */
/* PUBLICACIONES                                                       */
/* ------------------------------------------------------------------ */

// Cada bloque del contenido es un párrafo o una foto
export type Bloque =
  | { texto: string; textoEn?: string }
  | { foto: string; pie?: string; pieEn?: string };

export type Publicacion = {
  slug: string;
  fecha: string; // formato AAAA-MM-DD
  categoria: Categoria;
  imagen: string; // portada, dentro de /public
  titulo: string;
  tituloEn?: string;
  resumen: string;
  resumenEn?: string;
  contenido?: Bloque[];
};

// 👉 Agrega aquí tus publicaciones (se ordenan solas por fecha)
export const PUBLICACIONES: Publicacion[] = [
  {
    slug: "participacion-de-psv-en-el-evento-minpro-2023",
    fecha: "2023-09-07",
    categoria: "logros",
    imagen: "/publicaciones/minpro-2023/minpro-2023.jpg",
        titulo: "Participación de PSV en el evento MINPRO 2023",
    tituloEn: "PSV at the MINPRO 2023 event",
    resumen:
      "Los días 27 y 28 de junio estuvimos como expositores en MINPRO 2023, la feria organizada por el Grupo DIGAMMA en el Hotel Westin de Lima.",
    resumenEn:
      "On June 27 and 28 we took part as exhibitors at MINPRO 2023, the fair organized by Grupo DIGAMMA at the Westin Hotel in Lima.",
    contenido: [
      {
        texto:
          "Los días 27 y 28 de junio, PSV participó como expositor en MINPRO 2023, feria organizada por el Grupo DIGAMMA en el Hotel Westin de Lima.",
        textoEn:
          "On June 27 and 28, PSV took part as an exhibitor at MINPRO 2023, a fair organized by Grupo DIGAMMA at the Westin Hotel in Lima.",
      },
      {
        texto:
          "Nos representaron la Gerencia General y las direcciones de Producción, Ingeniería y Desarrollo, Logística, Marketing y Comercial, con el objetivo de fortalecer los vínculos con los proveedores del sector y con las unidades mineras presentes.",
        textoEn:
          "We were represented by General Management and the heads of Production, Engineering and Development, Logistics, Marketing and Sales, with the goal of strengthening ties with industry suppliers and the mining units in attendance.",
      },
      {
        texto:
          "Además de atender el stand, nuestra dirección formó parte de las actividades internas de la feria, entre ellas una rueda de negocios con compradores, responsables de licitaciones y otros cargos clave de las principales unidades mineras del país.",
        textoEn:
          "Besides running the stand, our leadership joined the fair’s internal activities, including a business roundtable with buyers, tender managers and other key roles from the country’s main mining units.",
      },
      {
        texto:
          "En la primera jornada asistimos a charlas sobre nuevos proyectos y ampliaciones mineras: Antamina, el proyecto El Zafranal, los avances de Buenaventura en San Gabriel y Yumpag, y las inversiones en litio del proyecto Falchani de Macusani Yellowcake.",
        textoEn:
          "On the first day we attended talks on new mining projects and expansions: Antamina, the El Zafranal project, Buenaventura’s progress at San Gabriel and Yumpag, and lithium investment at Macusani Yellowcake’s Falchani project.",
      },
      {
        foto: "/publicaciones/minpro-2023/ponencia-antamina.jpeg",
                pie: "Ponencia de Antamina durante la primera jornada.",
        pieEn: "Antamina’s talk on the first day.",
      },
      {
        texto:
          "La segunda jornada estuvo más ligada a nuestro trabajo en obras portuarias: César Ríos presentó los avances del Megapuerto de Chancay y Nicolas Gauthier habló sobre la ampliación del Muelle Sur del Puerto del Callao, a cargo de DP World.",
        textoEn:
          "The second day was closer to our port works: César Ríos presented progress on the Chancay Megaport, and Nicolas Gauthier spoke about DP World’s expansion of the South Pier at the Port of Callao.",
      },
      {
        foto: "/publicaciones/minpro-2023/stand-visitantes.jpg",
        pie: "Visitantes en el stand de PSV.",
        pieEn: "Visitors at the PSV stand.",
      },
      {
        texto:
          "Para PSV es importante que nuestros directivos se mantengan actualizados y que la empresa tenga una presencia activa en los eventos del sector, porque así seguimos fortaleciendo nuestras relaciones comerciales.",
        textoEn:
          "At PSV we make sure our leadership stays up to date and that the company keeps an active presence at industry events, as a way to keep strengthening our business relationships.",
      },
      {
        foto: "/publicaciones/minpro-2023/stand.jpg",
        pie: "Stand de PSV en MINPRO 2023.",
        pieEn: "PSV stand at MINPRO 2023.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* AYUDAS                                                              */
/* ------------------------------------------------------------------ */
export const titulo = (p: Publicacion) => (EN && p.tituloEn ? p.tituloEn : p.titulo);
export const resumen = (p: Publicacion) => (EN && p.resumenEn ? p.resumenEn : p.resumen);

export const nombreCategoria = (id: Categoria) => {
  const c = CATEGORIAS.find((x) => x.id === id);
  return c ? (EN ? c.en : c.es) : "";
};

export const formatoFecha = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(EN ? "en-US" : "es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const normalizar = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/* ------------------------------------------------------------------ */
/* ÍCONOS                                                              */
/* ------------------------------------------------------------------ */
const ICONOS: Record<Categoria | "todas", ReactNode> = {
  todas: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </>
  ),
  logros: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 6H5v1.5A3 3 0 0 0 8 10.5M16 6h3v1.5a3 3 0 0 1-3 3" />
      <path d="M12 13v4M8.5 20h7M10 17h4" />
    </>
  ),
  sgi: (
    <>
      <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3Z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  talento: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M16.5 14c2.6.2 4.5 2.4 4.5 5.5" />
    </>
  ),
};

export function Icono({ id }: { id: Categoria | "todas" }) {
  return (
    <svg className="pub-icono" viewBox="0 0 24 24" aria-hidden="true">
      {ICONOS[id]}
    </svg>
  );
}