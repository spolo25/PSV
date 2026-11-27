import { idiomaActual } from "../components/SelectorIdioma";

const EN = idiomaActual() === "en";

/* ------------------------------------------------------------------ */
/* Categorías                                                          */
/* ------------------------------------------------------------------ */
export type CategoriaId = "logros" | "sgi" | "talento";

export const CATEGORIAS: { id: CategoriaId; es: string; en: string }[] = [
  { id: "logros", es: "Logros y celebraciones", en: "Achievements & celebrations" },
  { id: "sgi", es: "Noticias SGI", en: "IMS news" },
  { id: "talento", es: "Talento PSV", en: "PSV talent" },
];

/* ------------------------------------------------------------------ */
/* Publicaciones                                                       */
/* ------------------------------------------------------------------ */
type Texto = {
  titulo: string;
  resumen: string;
  contenido: string[]; // cada elemento es un párrafo
};

export type Publicacion = {
  slug: string; // la parte final del enlace: /publicaciones/slug
  fecha: string; // formato AAAA-MM-DD
  categoria: CategoriaId;
  imagen: string; // ruta dentro de /public
  es: Texto;
  en: Texto;
};

// 👉 Para agregar una publicación nueva, copia un bloque { ... } y cámbialo
export const publicaciones: Publicacion[] = [
  {
    slug: "minpro-2023",
    fecha: "2023-09-07",
    categoria: "logros", // 👉 confirma si va en esta categoría
    imagen: "/publicaciones/MINPRO.jpg",
    es: {
      titulo: "Participación de PSV en el evento MINPRO 2023",
      resumen:
        "El 27 y 28 de junio participamos como expositores en la feria MINPRO 2023, organizada por el Grupo DIGAMMA en el Hotel Westin de Lima.",
      contenido: [
        "El pasado 27 y 28 de junio, nuestra empresa participó como expositor en la feria MINPRO 2023, organizada por el Grupo DIGAMMA, con sede en el Hotel Westin.",
        "La comisión asignada para esta feria fueron las altas direcciones de las áreas de Producción, Ingeniería y Desarrollo, Logística, Marketing y Comercial, y la Gerencia General.",
        "👉 Pega aquí el resto del texto de la publicación original.",
      ],
    },
    en: {
      titulo: "PSV at MINPRO 2023",
      resumen:
        "On June 27 and 28 we exhibited at MINPRO 2023, organized by Grupo DIGAMMA at the Westin Hotel in Lima.",
      contenido: [
        "On June 27 and 28, our company took part as an exhibitor at the MINPRO 2023 trade show, organized by Grupo DIGAMMA and held at the Westin Hotel.",
        "Our delegation was made up of the senior management of the Production, Engineering and Development, Logistics, Marketing and Sales areas, together with General Management.",
        "👉 Paste the rest of the article in English here.",
      ],
    },
  },
];

/* ------------------------------------------------------------------ */
/* Ayudas que usan las dos páginas                                     */
/* ------------------------------------------------------------------ */
export const formatearFecha = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString(EN ? "en-US" : "es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const nombreCategoria = (id: CategoriaId) => {
  const c = CATEGORIAS.find((cat) => cat.id === id);
  return c ? (EN ? c.en : c.es) : id;
};