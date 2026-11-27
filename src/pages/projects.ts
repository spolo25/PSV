export type Project = {
  slug: string;
  title: string;
  category: string;
  ensayo?: "pit" | "pda" | "estatica"; // 👉 solo para obras de ensayos
  location: string;
  summary: string;
  description: string;
  year: string;
  services: string[];
  cover: string;
  gallery: string[];
};

export const projects: Project[] = [
  /* ================================================================ */
  /* PILOTES PRE-EXCAVADOS                                             */
  /* ================================================================ */
  {
    slug: "preexcavados-ie-inmaculada-2026",
    title: "Pilotes pre-excavados – I.E. Inmaculada",
    category: "pre-excavados",
    location: "Chimbote, Áncash, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados para la Institución Educativa Inmaculada, en Chimbote.",
    // 👉 Revisar con el área técnica: número de pilotes, diámetro, profundidad, cliente, etc.
    description:
      "En 2026 ejecutamos la cimentación profunda con pilotes pre-excavados para la Institución Educativa Inmaculada, en Chimbote, Áncash. Los pilotes, vaciados in situ, transmiten las cargas de la edificación a estratos más profundos y resistentes, dando estabilidad a la estructura en un suelo de baja capacidad portante. Los trabajos se realizaron con equipos propios y personal especializado, cumpliendo los plazos y estándares de calidad del proyecto.",
    year: "2026",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación para edificación educativa",
      "Control de calidad de la ejecución",
    ],
    cover: "/proyectos/preexcavados-ie-inmaculada-2026/1.jpg",
    gallery: [
      "/proyectos/preexcavados-ie-inmaculada-2026/1.jpg",
      "/proyectos/preexcavados-ie-inmaculada-2026/2.jpg",
      "/proyectos/preexcavados-ie-inmaculada-2026/3.jpg",
    ],
  },
  {
    slug: "preexcavados-sauce-tarapoto-2026",
    title: "Pilotes pre-excavados – Sauce, Tarapoto", // 👉 agregar el nombre de la obra si lo tiene
    category: "pre-excavados",
    location: "Sauce, San Martín, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados en Sauce, en la región San Martín.",
    // 👉 Revisar con el área técnica: tipo de estructura, cliente, número de pilotes, diámetro, etc.
    description:
      "En 2026 ejecutamos la cimentación profunda con pilotes pre-excavados en Sauce, provincia de San Martín, en la Amazonía peruana. Los pilotes, vaciados in situ, transmiten las cargas de la estructura a estratos más profundos y resistentes. La obra implicó trasladar y operar nuestros equipos propios en la selva, demostrando nuestra capacidad de acceso para llegar a cada proyecto, donde se encuentre.",
    year: "2026",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Movilización de equipos a la selva",
      "Control de calidad de la ejecución",
    ],
    cover: "/proyectos/preexcavados-sauce-tarapoto-2026/1.jpg",
    gallery: [
      "/proyectos/preexcavados-sauce-tarapoto-2026/1.jpg",
      "/proyectos/preexcavados-sauce-tarapoto-2026/2.jpg",
      "/proyectos/preexcavados-sauce-tarapoto-2026/3.jpg",
    ],
  },

  /* ================================================================ */
  /* PILOTES HINCADOS                                                  */
  /* ================================================================ */
  {
    slug: "hincados-bayovar-pacasmayo-2023",
    title: "Pilotes hincados – Bayóvar, Pacasmayo",
    category: "hincados",
    location: "Bayóvar, Sechura, Piura, Perú",
    summary:
      "Hincado de pilotes prefabricados de concreto en Bayóvar, en el desierto de Sechura, para Pacasmayo.",
    // 👉 Revisar con el área técnica: estructura, cliente exacto, número y tipo de pilotes, etc.
    description:
      "En 2023 ejecutamos el hincado de pilotes prefabricados de concreto en Bayóvar, provincia de Sechura, Piura, para Pacasmayo. La obra se desarrolló sobre una plataforma de trabajo en una zona de estuario, entre cuerpos de agua y suelos salinos, donde los pilotes hincados transmiten las cargas de la estructura a estratos más profundos y resistentes. Los trabajos se realizaron con grúas y martillos de hincado propios, y personal especializado.",
    year: "2023",
    services: [
      "Hincado de pilotes prefabricados de concreto",
      "Cimentación profunda en zona de estuario",
      "Control de verticalidad y rechazo",
    ],
    cover: "/proyectos/hincados-bayovar-pacasmayo-2023/1.jpg",
    gallery: [
      "/proyectos/hincados-bayovar-pacasmayo-2023/1.jpg",
      "/proyectos/hincados-bayovar-pacasmayo-2023/2.jpg",
      "/proyectos/hincados-bayovar-pacasmayo-2023/3.jpg",
    ],
  },
  {
    slug: "hincados-mall-aventura-iquitos-2022",
    title: "Pilotes hincados – Mall Aventura Iquitos",
    category: "hincados",
    location: "Iquitos, Loreto, Perú",
    summary:
      "Hincado de pilotes de tubo de acero para la cimentación del centro comercial Mall Aventura, en Iquitos.",
    // 👉 Revisar con el área técnica: número de pilotes, diámetro, longitud, etc.
    description:
      "En 2022 ejecutamos el hincado de pilotes de tubo de acero para la cimentación del centro comercial Mall Aventura, en Iquitos, Loreto. Los pilotes hincados son una solución eficiente en los suelos blandos y con nivel freático alto de la Amazonía, ya que transmiten las cargas del edificio a estratos más profundos y resistentes. La obra implicó movilizar nuestros equipos propios hasta Iquitos, una ciudad sin acceso por carretera, demostrando nuestra capacidad de llegar a cada proyecto, donde se encuentre.",
    year: "2022",
    services: [
      "Hincado de pilotes de tubo de acero",
      "Cimentación para centro comercial",
      "Movilización de equipos a la Amazonía",
    ],
    cover: "/proyectos/hincados-mall-aventura-iquitos-2022/1.jpg",
    gallery: [
      "/proyectos/hincados-mall-aventura-iquitos-2022/1.jpg",
      "/proyectos/hincados-mall-aventura-iquitos-2022/3.jpg",
      "/proyectos/hincados-mall-aventura-iquitos-2022/2.jpg",
    ],
  },

  /* ================================================================ */
  /* TABLESTACAS                                                       */
  /* ================================================================ */
  {
    slug: "tablestacas-defensa-rio-piura-2021",
    title: "Tablestacas – Defensa ribereña del río Piura, tramo 2",
    category: "tablestacas",    location: "Piura, Perú",
    summary:
      "Hincado de tablestacas para la defensa ribereña del río Piura, en su tramo 2.",
    // 👉 Revisar con el área técnica: longitud de la defensa, cantidad y tipo de tablestacas, cliente, etc.
    description:
      "En 2021 ejecutamos el hincado de tablestacas metálicas para la defensa ribereña del río Piura, en su tramo 2. Las tablestacas forman una pantalla continua que protege las riberas frente a la erosión y las crecidas del río, una obra clave para reducir el riesgo de inundaciones en la ciudad. Los trabajos se realizaron con equipos propios de hincado y personal especializado.",
    year: "2021",
    services: [
      "Hincado de tablestacas metálicas",
      "Defensa ribereña contra inundaciones",
      "Control de verticalidad y alineamiento",
    ],
    cover: "/proyectos/tablestacas-defensa-rio-piura-2021/1.jpg",
    gallery: [
      "/proyectos/tablestacas-defensa-rio-piura-2021/1.jpg",
      "/proyectos/tablestacas-defensa-rio-piura-2021/2.jpg",
      "/proyectos/tablestacas-defensa-rio-piura-2021/3.jpg",
    ],
  },
  {
    slug: "tablestacas-sauce-tarapoto-2026",
    title: "Tablestacas – Sauce, Tarapoto", // 👉 agregar el nombre de la obra si lo tiene
    category: "tablestacas",    location: "Sauce, San Martín, Perú",
    summary:
      "Hincado de tablestacas en la ribera del río, en Sauce, región San Martín.",
    // 👉 Revisar con el área técnica: función de las tablestacas, longitud, cantidad, cliente, etc.
    description:
      "En 2026 ejecutamos el hincado de tablestacas metálicas en Sauce, provincia de San Martín, como parte de los trabajos en la ribera del río, junto a la cimentación con pilotes pre-excavados de la misma obra. Las tablestacas forman una pantalla continua que contiene el terreno y protege la zona de trabajo frente al agua. La obra implicó movilizar y operar nuestros equipos propios en la selva.",
    year: "2026",
    services: [
      "Hincado de tablestacas metálicas",
      "Contención en ribera de río",
      "Control de verticalidad y alineamiento",
    ],
    cover: "/proyectos/tablestacas-sauce-tarapoto-2026/1.jpg",
    gallery: [
      "/proyectos/tablestacas-sauce-tarapoto-2026/1.jpg",
      "/proyectos/tablestacas-sauce-tarapoto-2026/2.jpg",
      "/proyectos/tablestacas-sauce-tarapoto-2026/3.jpg",
    ],
  },

  /* ================================================================ */
  /* MICROPILOTES                                                      */
  /* ================================================================ */
  {
    slug: "micropilotes-represa-arin-2023",
    title: "Micropilotes – Represa Arín",
    category: "micropilotes",
    location: "Arín, Calca, Cusco, Perú", // 👉 confirmar la ubicación exacta
    summary:
      "Ejecución de micropilotes para la Represa Arín.",
    // 👉 Revisar con el área técnica: función de los micropilotes, cantidad, diámetro, longitud, cliente, etc.
    description:
      "En 2023 ejecutamos micropilotes para la Represa Arín. Los micropilotes, de pequeño diámetro, se ejecutan perforando el terreno, colocando una armadura de acero e inyectando lechada de cemento a presión, lo que permite transmitir cargas a estratos resistentes en terrenos difíciles y con acceso restringido. Los trabajos se realizaron con equipos de perforación propios y personal especializado.",
    year: "2023",
    services: [
      "Perforación e instalación de micropilotes",
      "Inyección de lechada de cemento",
      "Trabajos en obra hidráulica",
    ],
    cover: "/proyectos/micropilotes-represa-arin-2023/1.jpg",
    gallery: [
      "/proyectos/micropilotes-represa-arin-2023/1.jpg",
      "/proyectos/micropilotes-represa-arin-2023/2.jpg",
      "/proyectos/micropilotes-represa-arin-2023/3.jpg",
    ],
  },

  /* ================================================================ */
  /* ENSAYOS PARA PILOTES                                              */
  /* ================================================================ */
  {
    slug: "pit-spcc-cuajone-2022",
    title: "Pruebas de integridad PIT – SPCC Cuajone",
    category: "ensayos",
    ensayo: "pit",
    location: "Cuajone, Moquegua, Perú",
    summary:
      "Pruebas de integridad de pilotes (PIT) para Southern Peru Copper Corporation en la unidad minera Cuajone.",
    // 👉 Revisar con el área técnica: agregar número de pilotes, diámetros, estructura, etc.
    description:
      "En 2022 realizamos pruebas de integridad de pilotes (PIT), bajo la norma ASTM D5882, para Southern Peru Copper Corporation en la unidad minera Cuajone, en Moquegua. El ensayo permitió verificar la continuidad de los pilotes y detectar posibles cambios de sección o discontinuidades en el fuste, con equipos propios y personal especializado.",
    year: "2022",
    services: [
      "Pruebas de integridad de pilotes (PIT)",
      "Ensayos bajo norma ASTM D5882",
      "Informe técnico de resultados",
    ],
    cover: "/proyectos/pit-spcc-cuajone-2022/1.jpg",
    gallery: [
      "/proyectos/pit-spcc-cuajone-2022/1.jpg",
      "/proyectos/pit-spcc-cuajone-2022/2.jpg",
      "/proyectos/pit-spcc-cuajone-2022/3.jpg",
    ],
  },
  {
    slug: "pda-spcc-cuajone-2022",
    title: "Pruebas de carga dinámica PDA – SPCC Cuajone",
    category: "ensayos",
    ensayo: "pda",
    location: "Cuajone, Moquegua, Perú",
    summary:
      "Pruebas de carga dinámica (PDA) para Southern Peru Copper Corporation en la unidad minera Cuajone.",
    // 👉 Revisar con el área técnica: número de pilotes, cargas, estructura, etc.
    description:
      "En 2022 realizamos pruebas de carga dinámica (PDA), bajo la norma ASTM D4945, para Southern Peru Copper Corporation en la unidad minera Cuajone, en Moquegua. Mediante sensores instalados en el pilote durante el impacto, se estimó su capacidad de carga y se evaluó su integridad, con equipos propios y personal con certificación PDCA.",
    year: "2022",
    services: [
      "Pruebas de carga dinámica (PDA)",
      "Ensayos bajo norma ASTM D4945",
      "Informe técnico de resultados",
    ],
    cover: "/proyectos/pda-spcc-cuajone-2022/2.jpg",
    gallery: [
      "/proyectos/pda-spcc-cuajone-2022/2.jpg",
      "/proyectos/pda-spcc-cuajone-2022/1.jpg",
      "/proyectos/pda-spcc-cuajone-2022/3.jpg",
    ],
  },
  {
    slug: "estatica-psv-2017", // 👉 cambiar "psv" por el cliente u obra
    title: "Prueba de carga estática", // 👉 agregar el nombre de la obra
    category: "ensayos",
    ensayo: "estatica",
    location: "Perú", // 👉 ciudad y región de la obra
    summary:
      "Prueba de carga estática para verificar directamente la capacidad de carga de los pilotes.",
    // 👉 Revisar con el área técnica: obra, cliente, carga aplicada, número de pilotes, etc.
    description:
      "En 2017 realizamos una prueba de carga estática, bajo la norma ASTM D1143, aplicando carga axial de forma progresiva mediante gatos hidráulicos y un sistema de reacción, y midiendo el asentamiento del pilote en cada etapa. Es el ensayo de referencia para verificar la capacidad de carga del pilote y su comportamiento frente a las cargas de diseño.",
    year: "2017",
    services: [
      "Prueba de carga estática",
      "Ensayo bajo norma ASTM D1143",
      "Informe técnico de resultados",
    ],
    cover: "/proyectos/estatica-psv-2017/1.jpg",
    gallery: [
      "/proyectos/estatica-psv-2017/1.jpg",
      "/proyectos/estatica-psv-2017/2.jpg",
      "/proyectos/estatica-psv-2017/3.jpg",
    ],
  },

  /* ================================================================ */
  /* OBRAS DE REFERENCIA (por confirmar)                               */
  /* ================================================================ */
  {
    slug: "puente-comuneros",
    title: "Puente Comuneros",
    category: "Infraestructura",
    location: "Huancayo, Junín, Perú",
    summary:
      "Trabajos especializados de cimentación profunda para infraestructura vial.",
    description:
      "Referencia histórica de trabajos vinculados a las pruebas de carga y a la cimentación profunda del Puente Comuneros. En esta ficha se podrá documentar el alcance de los trabajos, las soluciones técnicas aplicadas y las características de la intervención, una vez que la información sea validada por la empresa.",
    year: "Por confirmar",
    services: [
      "Cimentaciones profundas",
      "Pruebas de carga en pilotes",
      "Ingeniería especializada",
    ],
    cover: "/slider/imagen1.jpg",
    gallery: [
      "/slider/imagen1.jpg",
      "/slider/imagen2.jpg",
      "/slider/imagen3.jpg",
    ],
  },
  {
    slug: "plataforma-pirana",
    title: "Plataforma Piraña — Lote 67",
    category: "Energía e industria",
    location: "Loreto, Perú",
    summary:
      "Referencia de trabajos de pilotaje para infraestructura industrial en la Amazonía.",
    description:
      "Referencia histórica de trabajos de hincado de pilotes para la plataforma Piraña, en el Lote 67. La ficha definitiva podrá incluir el sistema de cimentación empleado, el alcance de la obra, las condiciones del terreno y la participación específica de PSV, previa validación de los registros del proyecto.",
    year: "Por confirmar",
    services: [
      "Pilotaje",
      "Cimentaciones para infraestructura industrial",
      "Ejecución especializada",
    ],
    cover: "/slider/imagen2.jpg",
    gallery: [
      "/slider/imagen2.jpg",
      "/slider/imagen3.jpg",
      "/slider/imagen1.jpg",
    ],
  },
  {
    slug: "infraestructura-portuaria",
    title: "Infraestructura portuaria",
    category: "Obras portuarias",
    location: "Cartagena, Colombia",
    summary:
      "Referencia de trabajos históricos de infraestructura y estructuras portuarias.",
    description:
      "Esta ficha provisional representa referencias históricas de trabajos portuarios en Cartagena. Antes de publicarla, se debe confirmar el nombre oficial del proyecto, el cliente, el alcance ejecutado por PSV y las fotografías correspondientes a la obra.",
    year: "Por confirmar",
    services: [
      "Ingeniería portuaria",
      "Obras de contención",
      "Soluciones de cimentación",
    ],
    cover: "/slider/imagen3.jpg",
    gallery: [
      "/slider/imagen3.jpg",
      "/slider/imagen1.jpg",
      "/slider/imagen2.jpg",
    ],
  },
];