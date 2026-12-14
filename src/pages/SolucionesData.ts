export type Tecnologia = {
  titulo: string;
  subtitulo?: string; // ej.: "(ASTM D4945)"
  parrafos: string[];
  imagen?: string;
};

export type Solucion = {
  slug: string;
  titulo: string;
  imagen: string; // foto de la tarjeta del inicio
  descripcion: string; // resumen corto
  parrafos: string[]; // explicación principal
  imagenDestacada?: string; // foto grande (si no hay, usa "imagen")
  pieDeFoto?: string;
  aplicaciones: string[];
  tecnologiasTitulo?: string;
  tecnologias?: Tecnologia[];
  esEnsayo?: boolean; // true = va en "Tipos de ensayos", no en la grilla de soluciones
  norma?: string; // ej.: "ASTM D4945"
};

export const soluciones: Solucion[] = [
  {
    slug: "pilotes-pre-excavados",
    titulo: "Pilotes pre-excavados",
    imagen: "/soluciones/pilotes-pre-excavados.jpg",
    descripcion:
      "Pilotes de concreto vaciados in situ que transmiten las cargas a estratos profundos y resistentes.",
    parrafos: [
      "Se emplean cuando existen suelos débiles o inadecuados de baja capacidad portante cerca de la superficie del terreno y las cargas verticales deben transportarse a estratos más profundos de mayor resistencia. De esta manera, brindan estabilidad a diversas estructuras tales como edificaciones, puentes, presas, entre otras, que una cimentación superficial no podría proporcionar debido a los asentamientos excesivos o potencial de licuefacción.",
      "Contamos con diferentes tecnologías aplicables a los diferentes tipos de suelos.",
    ],
    pieDeFoto:
      "Pilotes Barrenados para Nueva Avenida Costa Verde – Tramo Rafael Escardó, Lima, Perú (2019)",
    aplicaciones: ["Edificaciones", "Puentes", "Presas", "Obras de infraestructura"],
  },
  {
    slug: "pilotes-hincados",
    titulo: "Pilotes hincados",
    imagen: "/soluciones/pilotes-hincados.jpg",
    descripcion:
      "Solución económica y eficiente para suelos de baja capacidad portante.",
    parrafos: [
      "Se aplican en cimentaciones de puentes, muelles, edificaciones y demás obras de infraestructura. Es una solución económica, eficiente y apropiada en suelos de baja capacidad portante, suelos con un nivel freático alto y/o capas gruesas de suelo blando.",
      "Contamos con una amplia experiencia en proyectos de pilotes hincados, un staff altamente capacitado y equipos propios de alta gama, que nos permite brindar a nuestros clientes la mejor solución considerando los plazos asignados y cuidando los costos.",
    ],
    aplicaciones: ["Puentes", "Muelles", "Edificaciones", "Suelos con nivel freático alto"],
  },
  {
    slug: "obras-portuarias",
    titulo: "Obras portuarias",
    imagen: "/soluciones/obras-portuarias.jpg",
    descripcion:
      "Infraestructura portuaria que integra el transporte terrestre y marítimo.",
    parrafos: [
      "Integran los sistemas de transporte terrestre y marítimo mediante infraestructura portuaria, como muelles y puertos. Incluyen un conjunto de obras civiles e instalaciones mecánicas, eléctricas y electrónicas, fijas y flotantes, que facilitan las operaciones portuarias de carga y descarga, y desarrollan el comercio, turismo, cabotaje y actividades de pesca.",
      "Contamos con experiencia en el territorio nacional e internacional, con personal especializado en brindar la mejor solución, orientados al cumplimiento de metas, costos y plazos asignados.",
    ],
    pieDeFoto:
      "Construcción de Terminal Marítimo para embarque de Ácido Sulfúrico para SPCC en Bahía Tablones, Ilo, Perú (2009)",
    aplicaciones: ["Muelles", "Terminales marítimos", "Puertos", "Embarcaderos"],
  },
  {
    slug: "anclajes",
    titulo: "Pantallas y anclajes",
    imagen: "/soluciones/anclajes.jpg",
    descripcion:
      "Estructuras de sostenimiento que soportan los empujes del suelo, agua y sobrecargas.",
    parrafos: [
      "Identificados como estructuras de sostenimiento, permiten que el muro soporte los empujes del suelo, agua y sobrecargas; este sistema puede ser temporal o permanente, dependiendo de las particularidades del proyecto.",
      "Otro punto a resaltar es la rapidez de su proceso constructivo aplicado en obras como estabilización de taludes, presas, sótanos, etc., lo que permite destacar frente a otros métodos de estabilización.",
    ],
    pieDeFoto:
      "Instalación de 450 anclajes para el proyecto Costa Verde, Lima, Perú (2021)",
    aplicaciones: ["Estabilización de taludes", "Sótanos", "Presas", "Muros de contención"],
  },
  {
    slug: "micropilotes",
    titulo: "Micropilotes",
    imagen: "/soluciones/micropilotes.jpg",
    descripcion:
      "Pilotes de pequeño diámetro para espacios reducidos y refuerzo de cimentaciones.",
    // 👉 Texto de ejemplo: revisar con el área técnica
    parrafos: [
      "Son pilotes de pequeño diámetro que se ejecutan perforando el terreno, colocando una armadura de acero, generalmente tubular, e inyectando lechada de cemento a presión.",
      "Gracias al tamaño reducido de sus equipos, son ideales para trabajar en espacios con acceso restringido, dentro de edificaciones existentes o para reforzar cimentaciones que necesitan mayor capacidad.",
    ],
    aplicaciones: ["Recalce de cimentaciones", "Accesos restringidos", "Refuerzo estructural", "Terrenos con roca"],
  },
    {
    slug: "tablestacas",
    titulo: "Tablestacas",
    imagen: "/proyectos/tablestacas-defensa-rio-piura-2021/1.jpg",
    imagenDestacada: "/proyectos/tablestacas-sauce-tarapoto-2026/1.jpg",
    pieDeFoto: "Hincado de tablestacas en Sauce, Tarapoto.",
    descripcion:
      "Muros de perfiles de acero hincados en el terreno para contener suelo y agua en excavaciones, riberas y obras portuarias.",
    parrafos: [
      "Las tablestacas son perfiles de acero que se unen entre sí por sus bordes y se hincan en el terreno hasta formar un muro continuo. Ese muro contiene el empuje del suelo y del agua, por lo que se usa tanto en obras temporales como en estructuras permanentes.",
      "Se instalan con rapidez y sin necesidad de excavar previamente, lo que las hace ideales para trabajos junto a ríos, en el mar o en zonas con napa freática alta. Además, en obras temporales pueden extraerse y reutilizarse.",
    ],
    aplicaciones: [
      "Defensas ribereñas y encauzamiento de ríos",
      "Muros de contención permanentes",
      "Sostenimiento de excavaciones y sótanos",
      "Muelles y obras portuarias",
      "Ataguías para trabajar en seco dentro del agua",
      "Canales y obras hidráulicas",
    ],
  },
  {
    slug: "ensayos-de-pilotes",
    titulo: "Ensayos para pilotes",
    imagen: "/soluciones/ensayos-de-pilotes.jpg",
    descripcion:
      "Ensayos que determinan la capacidad e integridad de los pilotes.",
    parrafos: [
      "Determinan experimentalmente la existencia de defectos en los pilotes. Contamos con un portafolio variado de tipos de ensayos y equipos propios que nos permiten una mayor capacidad de atención, respuesta y emisión de los informes para nuestros clientes.",
      "Nuestro staff experimentado cuenta con la certificación PDCA (Pile Driving Contractors Association), que garantiza la formación de calidad de nuestros ingenieros. Tus ensayos están seguros en nuestras manos, cotiza con nosotros.",
    ],
    pieDeFoto:
      "Prueba PDA para la Planta Desaladora en Shougang, Marcona, Perú (2019)",
    aplicaciones: ["Control de calidad", "Verificación de diseño", "Pilotes hincados", "Pilotes vaciados in situ"],
    tecnologiasTitulo: "Tipos de ensayos",
    // 👉 Textos de ejemplo: revisar con el área técnica
    tecnologias: [
      {
        titulo: "Pruebas de carga dinámica PDA",
        subtitulo: "(ASTM D4945)",
        parrafos: [
          "Miden la fuerza y la velocidad en la cabeza del pilote durante el impacto de un martillo, mediante sensores conectados a un analizador de hincado (PDA).",
          "Permiten estimar la capacidad de carga del pilote, evaluar su integridad y verificar el desempeño del sistema de hincado, de forma rápida y en varios pilotes por jornada.",
        ],
        imagen: "/soluciones/ensayos/pda.jpg",
      },
      {
        titulo: "Pruebas de integridad de rebote de onda",
        subtitulo: "(ASTM D5882)",
        parrafos: [
          "Se golpea la cabeza del pilote con un martillo de mano y un sensor registra la onda que viaja a lo largo del pilote y se refleja.",
          "Permite detectar de manera rápida y económica cambios de sección, fisuras o discontinuidades en el fuste del pilote.",
        ],
        imagen: "/soluciones/ensayos/rebote-de-onda.jpg",
      },
      {
        titulo: "Pruebas de integridad ultrasónica – Cross Hole",
        subtitulo: "(ASTM D6760)",
        parrafos: [
          "Se emiten pulsos ultrasónicos entre tubos de acceso instalados dentro del pilote antes del vaciado del concreto.",
          "Permite evaluar la calidad del concreto en toda la longitud del pilote e identificar zonas con defectos o anomalías.",
        ],
        imagen: "/soluciones/ensayos/cross-hole.jpg",
      },
      {
        titulo: "Prueba de carga estática",
        subtitulo: "(ASTM D1143)",
        parrafos: [
          "Se aplica una carga controlada sobre el pilote de forma gradual, midiendo su desplazamiento en cada etapa.",
          "Es el ensayo de referencia para verificar directamente la capacidad de carga del pilote y su comportamiento frente a las cargas de diseño.",
        ],
        imagen: "/soluciones/ensayos/carga-estatica.jpg",
      },
    ],
  },

  /* ================================================================ */
  /* TIPOS DE ENSAYOS (cada uno con su propia página de detalle)       */
  /* 👉 Textos de ejemplo: revisar con el área técnica                 */
  /* ================================================================ */
  {
    slug: "pruebas-de-integridad-pit",
    titulo: "Pruebas de integridad de pilotes (PIT)",
    imagen: "/ensayos/pit.jpg",
    esEnsayo: true,
    norma: "ASTM D5882",
    descripcion:
      "Ensayo de baja deformación que detecta discontinuidades o defectos a lo largo del fuste del pilote.",
    parrafos: [
      "La prueba de integridad de pilotes (PIT), normada por la ASTM D5882, es un ensayo de baja deformación: se golpea la cabeza del pilote con un martillo de mano y un sensor registra la onda que viaja a lo largo del pilote y se refleja.",
      "Permite detectar de manera rápida y económica cambios de sección, fisuras o discontinuidades en el fuste, y evaluar muchos pilotes en una misma jornada. Nuestro staff certificado y nuestros equipos propios nos permiten entregar informes en plazos cortos.",
    ],
    aplicaciones: [
      "Pilotes vaciados in situ",
      "Pilotes prefabricados",
      "Control de calidad masivo",
      "Detección de defectos en el fuste",
    ],
  },
  {
    slug: "pruebas-de-carga-dinamica-pda",
    titulo: "Pruebas de carga dinámica (PDA)",
    imagen: "/ensayos/pda.jpg",
    esEnsayo: true,
    norma: "ASTM D4945",
    descripcion:
      "Ensayo de alta deformación que estima la capacidad de carga del pilote y evalúa el hincado.",
    parrafos: [
      "La prueba de carga dinámica (PDA), normada por la ASTM D4945, mide la fuerza y la velocidad en la cabeza del pilote durante el impacto de un martillo, mediante sensores conectados a un analizador de hincado.",
      "Permite estimar la capacidad de carga del pilote, evaluar su integridad y verificar el desempeño del sistema de hincado, de forma rápida y en varios pilotes por jornada. Nuestro staff cuenta con la certificación PDCA.",
    ],
    aplicaciones: [
      "Pilotes hincados",
      "Pilotes vaciados in situ",
      "Verificación de capacidad de carga",
      "Control del hincado",
    ],
  },
  {
    slug: "pruebas-de-carga-estatica",
    titulo: "Pruebas de carga estática",
    imagen: "/ensayos/carga-estatica.jpg",
    esEnsayo: true,
    norma: "ASTM D1143",
    descripcion:
      "Ensayo de referencia que verifica directamente la capacidad de carga del pilote.",
    parrafos: [
      "La prueba de carga estática, normada por la ASTM D1143, aplica una carga axial controlada sobre el pilote de forma gradual, mediante gatos hidráulicos y un sistema de reacción, midiendo su desplazamiento en cada etapa.",
      "Es el ensayo de referencia para verificar directamente la capacidad de carga del pilote y su comportamiento frente a las cargas de diseño. Contamos con equipos propios y personal especializado para su ejecución e interpretación.",
    ],
    aplicaciones: [
      "Verificación de diseño",
      "Pilotes de prueba",
      "Comparación con ensayos dinámicos",
      "Obras de gran envergadura",
    ],
  },
];