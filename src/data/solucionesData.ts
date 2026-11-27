export type Obra = {
  nombre: string;
  imagen: string;
  ubicacion: string;
  cliente?: string;
  anio?: string;
};

export type Solucion = {
  slug: string;
  titulo: string;
  imagen: string; // foto de la tarjeta del inicio
  descripcion: string; // resumen corto
  explicacion: string[]; // párrafos de la explicación técnica
  aplicaciones: string[]; // dónde se usa
  imagenDestacada?: string; // foto grande de la página (si no hay, usa "imagen")
  pieDeFoto?: string; // texto debajo de la foto grande
  obras: Obra[];
};

export const soluciones: Solucion[] = [
  {
    slug: "pilotes-pre-excavados",
    titulo: "Pilotes pre-excavados",
    imagen: "/soluciones/pilotes-pre-excavados.jpg",
    descripcion:
      "Pilotes de concreto armado vaciados in situ para transmitir grandes cargas a estratos profundos.",
    explicacion: [
      "Se emplean cuando existen suelos débiles o de baja capacidad portante cerca de la superficie y las cargas de la estructura deben transmitirse a estratos más profundos y resistentes.",
      "El proceso consiste en perforar el terreno, colocar la armadura de acero y vaciar el concreto en el sitio. Al no hincar elementos a golpes, genera menos ruido y vibraciones, lo que lo hace adecuado para zonas urbanas.",
    ],
    aplicaciones: ["Edificaciones", "Puentes", "Viaductos", "Obras industriales"],
    imagenDestacada: "/soluciones/pilotes-pre-excavados.jpg",
    pieDeFoto:
      "Pilotes Barrenados para Nueva Avenida Costa Verde – Tramo Rafael Escardó, Lima, Perú (2019)",
    obras: [
      // 👉 EJEMPLO: reemplaza con tus obras reales
      {
        nombre: "Nombre de la obra",
        imagen: "/obras/pilotes-pre-excavados-1.jpg",
        ubicacion: "Lima, Perú",
        cliente: "Nombre del cliente",
        anio: "2024",
      },
    ],
  },
  {
    slug: "pilotes-hincados",
    titulo: "Pilotes hincados",
    imagen: "/soluciones/pilotes-hincados.jpg",
    descripcion:
      "Elementos prefabricados introducidos en el terreno mediante equipos de hincado.",
    explicacion: [
      "Son elementos prefabricados de concreto o acero que se introducen en el terreno mediante golpes de martillo o vibración, hasta alcanzar la profundidad o resistencia de diseño.",
      "Permiten avanzar con rapidez y no generan material excedente de excavación. En suelos granulares, el hincado además ayuda a densificar el terreno alrededor del pilote.",
    ],
    aplicaciones: ["Suelos blandos", "Muelles", "Obras industriales", "Plazos cortos"],
    obras: [],
  },
  {
    slug: "obras-portuarias",
    titulo: "Obras portuarias",
    imagen: "/soluciones/obras-portuarias.jpg",
    descripcion:
      "Cimentaciones profundas para muelles, embarcaderos y estructuras marítimas.",
    explicacion: [
      "Ejecutamos cimentaciones profundas para estructuras marítimas como muelles, embarcaderos y plataformas, donde los pilotes deben trabajar en agua y en suelos marinos.",
      "Este tipo de obras exige planificar la logística en el mar, controlar con precisión la ubicación de cada pilote y considerar las condiciones de oleaje, mareas y corrosión.",
    ],
    aplicaciones: ["Muelles", "Embarcaderos", "Plataformas marítimas", "Defensas costeras"],
    obras: [],
  },
  {
    slug: "anclajes",
    titulo: "Anclajes",
    imagen: "/soluciones/anclajes.jpg",
    descripcion:
      "Sistemas que transmiten cargas al terreno para estabilizar excavaciones y taludes.",
    explicacion: [
      "Los anclajes son elementos que se instalan en perforaciones dentro del terreno y se fijan mediante inyección de lechada. Una vez tensados, transmiten esfuerzos de tracción al suelo o a la roca.",
      "Se utilizan para sostener muros pantalla en excavaciones profundas, estabilizar taludes y asegurar estructuras sometidas a empujes laterales.",
    ],
    aplicaciones: ["Sótanos profundos", "Muros pantalla", "Estabilización de taludes", "Muros de contención"],
    obras: [],
  },
  {
    slug: "micropilotes",
    titulo: "Micropilotes",
    imagen: "/soluciones/micropilotes.jpg",
    descripcion:
      "Pilotes de pequeño diámetro para espacios reducidos y recalce de estructuras.",
    explicacion: [
      "Son pilotes de pequeño diámetro que se ejecutan perforando el terreno, colocando una armadura de acero, generalmente tubular, e inyectando lechada de cemento.",
      "Gracias al tamaño reducido de sus equipos, son ideales para trabajar en espacios con acceso restringido, dentro de edificaciones existentes o para reforzar cimentaciones.",
    ],
    aplicaciones: ["Recalce de cimentaciones", "Accesos restringidos", "Refuerzo estructural", "Terrenos con roca"],
    obras: [],
  },
  {
    slug: "ensayos-de-pilotes",
    titulo: "Ensayos de pilotes",
    imagen: "/soluciones/ensayos-de-pilotes.jpg",
    descripcion:
      "Pruebas de carga e integridad para verificar el desempeño de los pilotes.",
    explicacion: [
      "Los ensayos permiten verificar que los pilotes cumplan con la capacidad de carga y la integridad establecidas en el diseño, antes y durante la ejecución del proyecto.",
      "Según cada proyecto, se aplican pruebas de carga estática, ensayos de carga dinámica y ensayos de integridad, entregando resultados confiables para la toma de decisiones.",
    ],
    aplicaciones: ["Carga estática", "Carga dinámica", "Integridad de pilotes", "Control de calidad"],
    obras: [],
  },
];