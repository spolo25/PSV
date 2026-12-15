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
gallery: (string | { src: string; pie: string })[];};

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
    {
    slug: "preexcavados-chiquimayo-llapamayo-2023",
    title: "Pilotes pre-excavados – Puentes Chiquimayo y Llapamayo",
    category: "pre-excavados",
    location: "Melgar, Puno, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados para los puentes Chiquimayo y Llapamayo, en el altiplano de Puno.",
    // 👉 Revisar con el área técnica: cliente, número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2023 ejecutamos la cimentación con pilotes pre-excavados para los puentes Chiquimayo y Llapamayo, en la provincia de Melgar, Puno. Los pilotes, vaciados in situ, transmiten las cargas de los puentes a estratos profundos y resistentes del cauce. La obra se realizó a casi 4 000 m s. n. m., con perforadoras propias y personal especializado, en las exigentes condiciones climáticas del altiplano.",
    year: "2023",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación de puentes",
      "Trabajos a gran altitud",
    ],
    cover: "/proyectos/preexcavados-chiquimayo-llapamayo-2023/1.jpg",
    gallery: [
      "/proyectos/preexcavados-chiquimayo-llapamayo-2023/1.jpg",
      "/proyectos/preexcavados-chiquimayo-llapamayo-2023/2.jpg",
      "/proyectos/preexcavados-chiquimayo-llapamayo-2023/3.jpg",
    ],
  },
    {
    slug: "preexcavados-puente-jorge-chavez-uchiza-2023",
    title: "Pilotes pre-excavados – Puente Jorge Chávez, Uchiza",
    category: "pre-excavados",
    location: "Uchiza, San Martín, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados para el Puente Jorge Chávez, en Uchiza.",
    // 👉 Revisar con el área técnica: cliente, número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2023 ejecutamos la cimentación con pilotes pre-excavados para el Puente Jorge Chávez, en Uchiza, región San Martín. Los pilotes, vaciados in situ, transmiten las cargas del puente a estratos profundos y resistentes del cauce del río. La obra implicó movilizar perforadoras y grúas propias a la selva y trabajar dentro del cauce, demostrando nuestra capacidad de acceso para llegar a cada proyecto, donde se encuentre.",
    year: "2023",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación de puentes",
      "Trabajos en cauce de río",
    ],
    cover: "/proyectos/preexcavados-puente-jorge-chavez-uchiza-2023/1.jpg",
    gallery: [
      "/proyectos/preexcavados-puente-jorge-chavez-uchiza-2023/1.jpg",
      "/proyectos/preexcavados-puente-jorge-chavez-uchiza-2023/2.jpg",
      "/proyectos/preexcavados-puente-jorge-chavez-uchiza-2023/3.jpg",
    ],
  },
  {
    slug: "preexcavados-iep-glorioso-sjl-2025",
    title: "Pilotes pre-excavados – I.E.P. Glorioso, San Juan de Lurigancho",
    category: "pre-excavados",
    location: "San Juan de Lurigancho, Lima, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados para la Institución Educativa Glorioso, en San Juan de Lurigancho.",
    // 👉 Revisar con el área técnica: cliente, número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2025 ejecutamos la cimentación con pilotes pre-excavados para la Institución Educativa Glorioso, en San Juan de Lurigancho, Lima. Los pilotes, vaciados in situ con su armadura de acero, transmiten las cargas de la edificación a estratos profundos y resistentes. Los trabajos se realizaron en plena zona urbana, junto a viviendas y en coordinación con la construcción del edificio, con perforadoras propias y personal especializado.",
    year: "2025",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación para edificación educativa",
      "Trabajos en zona urbana",
    ],
    cover: "/proyectos/preexcavados-iep-glorioso-sjl-2025/1.jpg",
    gallery: [
      "/proyectos/preexcavados-iep-glorioso-sjl-2025/1.jpg",
      "/proyectos/preexcavados-iep-glorioso-sjl-2025/2.jpg",
      "/proyectos/preexcavados-iep-glorioso-sjl-2025/3.jpg",
    ],
  },
    {
    slug: "preexcavados-puente-el-palmo-olmos-2025",
    title: "Pilotes pre-excavados – Puente El Palmo, Olmos",
    category: "pre-excavados",
    location: "Olmos, Lambayeque, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados para el Puente El Palmo, en Olmos.",
    // 👉 Revisar con el área técnica: cliente, número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2025 ejecutamos la cimentación con pilotes pre-excavados para el Puente El Palmo, en Olmos, Lambayeque. Los pilotes, vaciados in situ, se construyeron en el cauce del río, sobre un terreno de cantos rodados, y transmiten las cargas del puente a estratos profundos y resistentes. Los trabajos se realizaron con perforadoras y grúas propias y personal especializado.",
    year: "2025",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación de puentes",
      "Trabajos en cauce de río",
    ],
    cover: "/proyectos/preexcavados-puente-el-palmo-olmos-2025/1.jpg",
    gallery: [
      "/proyectos/preexcavados-puente-el-palmo-olmos-2025/1.jpg",
      "/proyectos/preexcavados-puente-el-palmo-olmos-2025/2.jpg",
      "/proyectos/preexcavados-puente-el-palmo-olmos-2025/3.jpg",
    ],
  },
    {
    slug: "preexcavados-spcc-chancadora-haug-2025",
    title: "Pilotes pre-excavados – Reubicación de chancadora SPCC",
    category: "pre-excavados",
    location: "Moquegua, Perú", // 👉 confirmar la unidad minera (Cuajone o Toquepala) y la región
    summary:
      "Cimentación con pilotes pre-excavados para la reubicación de la chancadora de Southern Peru Copper Corporation, junto a HAUG.",
    // 👉 Revisar con el área técnica: número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2025 ejecutamos la cimentación con pilotes pre-excavados para la reubicación de la chancadora de Southern Peru Copper Corporation (SPCC), en coordinación con HAUG. Los pilotes, vaciados in situ con armaduras de acero de gran diámetro, sostienen la losa de cimentación de la nueva chancadora, una estructura sometida a cargas pesadas y vibraciones. Los trabajos se realizaron dentro de una operación minera en marcha, con perforadoras y grúas propias y personal especializado.",
    year: "2025",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación para equipos mineros",
      "Trabajos dentro de operación minera",
    ],
    cover: "/proyectos/preexcavados-spcc-chancadora-haug-2025/1.jpg",
    gallery: [
      "/proyectos/preexcavados-spcc-chancadora-haug-2025/1.jpg",
      "/proyectos/preexcavados-spcc-chancadora-haug-2025/3.jpg",
      "/proyectos/preexcavados-spcc-chancadora-haug-2025/2.jpg",
    ],
  },
    {
    slug: "preexcavados-viaducto-lima-2025",
    title: "Pilotes pre-excavados – Viaducto en Lima", // 👉 agregar el nombre oficial del viaducto
    category: "pre-excavados",
    location: "Lima, Perú", // 👉 confirmar el distrito
    summary:
      "Cimentación profunda con pilotes pre-excavados para un viaducto en Lima.",
    // 👉 Revisar con el área técnica: nombre del viaducto, cliente, número de pilotes, diámetro, profundidad, etc.
    description:
      "En 2025 ejecutamos la cimentación con pilotes pre-excavados para un viaducto en Lima. Los pilotes, vaciados in situ con su armadura de acero, transmiten las cargas de la estructura a estratos profundos y resistentes. Los trabajos se realizaron en plena ciudad, junto a avenidas con tránsito y comercio activo, con varias perforadoras propias trabajando en simultáneo para cumplir los plazos de la obra.",
    year: "2025",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación de viaducto",
      "Trabajos en zona urbana",
    ],
    cover: "/proyectos/preexcavados-viaducto-lima-2025/1.jpg",
    gallery: [
      "/proyectos/preexcavados-viaducto-lima-2025/1.jpg",
      "/proyectos/preexcavados-viaducto-lima-2025/2.jpg",
      "/proyectos/preexcavados-viaducto-lima-2025/3.jpg",
    ],
  },
    {
    slug: "preexcavados-puente-bernales-ica-2026",
    title: "Pilotes pre-excavados – Puente Bernales, Ica",
    category: "pre-excavados",
    location: "Ica, Perú",
    summary:
      "Cimentación profunda con pilotes pre-excavados y ensayo de carga para el Puente Bernales, en Ica.",
    // 👉 Revisar con el área técnica: cliente, número de pilotes, diámetro, profundidad, tipo de ensayo, etc.
    description:
      "En 2026 ejecutamos la cimentación con pilotes pre-excavados para el Puente Bernales, en Ica. Los pilotes, vaciados in situ, transmiten las cargas del puente a estratos profundos y resistentes. Los trabajos se realizaron junto a los muros de contención de la obra, en un espacio reducido, con perforadoras propias y personal especializado. Además, verificamos la capacidad de los pilotes mediante un ensayo de carga.",
    year: "2026",
    services: [
      "Pilotes pre-excavados vaciados in situ",
      "Cimentación de puentes",
      "Ensayo de carga en pilotes",
    ],
    cover: "/proyectos/preexcavados-puente-bernales-ica-2026/1.jpg",
    gallery: [
      "/proyectos/preexcavados-puente-bernales-ica-2026/1.jpg",
      "/proyectos/preexcavados-puente-bernales-ica-2026/2.jpg",
      "/proyectos/preexcavados-puente-bernales-ica-2026/3.jpg",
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
  /* OBRAS PORTUARIAS                                                  */
  /* ================================================================ */
    {
    slug: "portuaria-shougang-marcona-2018",
    title: "Pilotes perforados y plataforma – Shougang Hierro Perú",
    category: "portuarias",
    location: "San Juan de Marcona, Nasca, Ica, Perú",
    summary:
      "Pilotes de concreto armado perforados en el mar y plataforma estructural para Shougang Hierro Perú, en Marcona.",
    // 👉 Revisar con el área técnica: número de pilotes, diámetro, profundidad, uso de la plataforma, etc.
    description:
      "Entre 2017 y 2018 ejecutamos pilotes de concreto armado perforados y la plataforma estructural para Shougang Hierro Perú S.A.A., en San Juan de Marcona, Ica. Los pilotes se perforaron en el mar desde un puente de trabajo, con camisas metálicas y armaduras de acero de gran diámetro, y sobre ellos se vació la losa de la plataforma. Los trabajos se realizaron con perforadora BAUER y grúas propias, en un frente marino expuesto al oleaje y con turnos que incluían trabajo nocturno.",
    year: "2017 – 2018",
    services: [
      "Pilotes de concreto armado perforados en el mar",
      "Plataforma estructural de concreto",
      "Puente de trabajo para equipos",
    ],
    cover: "/proyectos/portuaria-shougang-marcona-2018/1.jpg",
    gallery: [
      "/proyectos/portuaria-shougang-marcona-2018/1.jpg",
      "/proyectos/portuaria-shougang-marcona-2018/2.jpg",
      "/proyectos/portuaria-shougang-marcona-2018/3.jpg",
    ],
  },
    {
    slug: "portuaria-petrotal-2023-2024",
    title: "Petrotal – Muelles fluviales y taller en Pucallpa",
    category: "portuarias",
    location: "Bretaña, Loreto, Perú",
    summary:
      "Construcción y montaje de muelles fluviales de carga líquida y carga seca para Petrotal en la Amazonía peruana, con taller de fabricación en Pucallpa.",
    // 👉 Revisar con el área técnica: dimensiones de los muelles, número y tipo de pilotes, etc.
    description:
      "Entre 2023 y 2024 desarrollamos para Petrotal un conjunto de obras fluviales en Bretaña, Loreto. El proyecto comprendió la construcción del muelle de carga líquida y del muelle de carga seca, ambos sobre pilotes de acero hincados en el río desde barcazas, para el transporte de crudo y de suministros. La capacidad de los pilotes se verificó con ensayos de carga dinámica (PDA). Para fabricar las estructuras metálicas y prefabricar elementos de concreto instalamos un taller en Pucallpa, desde donde todo se trasladó por vía fluvial, y finalmente realizamos el montaje del muelle de carga seca. La obra demostró nuestra capacidad de acceso y logística para ejecutar proyectos portuarios en zonas remotas de la selva.",
    year: "2023 – 2024",
    services: [
      "Muelle de carga líquida",
      "Muelle de carga seca",
      "Taller de fabricación en Pucallpa",
      "Montaje de muelle de carga seca",
      "Ensayos de carga dinámica (PDA)",
    ],
    cover: "/proyectos/portuaria-petrotal-2023-2024/1.jpg",
    gallery: [
      { src: "/proyectos/portuaria-petrotal-2023-2024/1.jpg", pie: "Barcaza con grúa y equipos para el muelle de carga líquida, en el río" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/11.jpg", pie: "Montaje de la estructura del muelle de carga seca sobre el río" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/7.jpg", pie: "Izaje de vigas de acero en el taller de Pucallpa" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/4.jpg", pie: "Hincado de pilotes de acero en el muelle de carga seca" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/8.jpg", pie: "Soldadura de estructuras metálicas en el taller de Pucallpa" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/2.jpg", pie: "Hincado de pilotes en la estructura del muelle de carga líquida" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/9.jpg", pie: "Encofrado de elementos de concreto prefabricados en el taller de Pucallpa" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/10.jpg", pie: "Hincado y control topográfico durante el montaje del muelle de carga seca" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/6.jpg", pie: "Ensayo de carga dinámica (PDA) en los pilotes del muelle de carga seca" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/3.jpg", pie: "Grúa SANY trabajando sobre la barcaza en el muelle de carga líquida" },
      { src: "/proyectos/portuaria-petrotal-2023-2024/5.jpg", pie: "Izaje de un pilote de acero en el muelle de carga seca" },
    ],
  },
    {
    slug: "portuaria-la-pastora-jcq-2023",
    title: "Muelle fluvial La Pastora", // 👉 confirmar el nombre oficial de la obra
    category: "portuarias",
    location: "Perú", // 👉 agregar ciudad y región
    summary:
      "Estructura portuaria fluvial sobre pilotes de acero verticales e inclinados, en la ribera del río.",
    // 👉 Revisar con el área técnica: cliente (JCQ), uso de la estructura, número y tipo de pilotes, etc.
    description:
      "En 2023 ejecutamos el hincado de pilotes de acero para la estructura portuaria fluvial La Pastora. La estructura está formada por pilotes tubulares verticales y pilotes inclinados que le dan estabilidad frente a la corriente del río y a las crecidas, unidos por vigas metálicas en la parte superior. Los trabajos se realizaron desde el río, con equipos propios de hincado y personal especializado.",
    year: "2023",
    services: [
      "Hincado de pilotes de acero en el río",
      "Pilotes verticales e inclinados",
      "Estructura portuaria fluvial",
    ],
    cover: "/proyectos/portuaria-la-pastora-jcq-2023/1.jpg",
    gallery: [
      { src: "/proyectos/portuaria-la-pastora-jcq-2023/1.jpg", pie: "Vista general de la estructura sobre pilotes en la ribera del río" },
      { src: "/proyectos/portuaria-la-pastora-jcq-2023/2.jpg", pie: "Pilotes de acero verticales e inclinados que dan estabilidad a la estructura" },
    ],
  },
  {
    slug: "portuaria-muelle-santa-enma-paita-2002",
    title: "Muelle Santa Enma – Paita",
    category: "portuarias",
    location: "Paita, Piura, Perú",
    summary:
      "Construcción del Muelle Santa Enma, una plataforma sobre pilotes que se adentra en el mar de Paita.",
    // 👉 Revisar con el área técnica: cliente, longitud del muelle, número y tipo de pilotes, etc.
    description:
      "Entre 2000 y 2002 participamos en la construcción del Muelle Santa Enma, en Paita, Piura. El muelle es una plataforma de concreto sobre pilotes que se adentra en el mar y termina en una zona de atraque para embarcaciones. La obra implicó trabajar en ambiente marino, con equipos y personal especializado en cimentaciones profundas y obras portuarias.",
    year: "2000 – 2002",
    services: [
      "Construcción de muelle sobre pilotes",
      "Cimentación en ambiente marino",
      "Plataforma de atraque",
    ],
    cover: "/proyectos/portuaria-muelle-santa-enma-paita-2002/1.jpg",
    gallery: ["/proyectos/portuaria-muelle-santa-enma-paita-2002/1.jpg"],
  },
    {
    slug: "portuaria-muelle-armada-ecuador-2006",
    title: "Muelle de la Armada del Ecuador",
    category: "portuarias",
    location: "Ecuador", // 👉 agregar la ciudad
    summary:
      "Construcción de un muelle sobre pilotes para la Armada del Ecuador (Ecuadorian Navy Pier).",
    // 👉 Revisar con el área técnica: ciudad, longitud del muelle, número y tipo de pilotes, etc.
    description:
      "Entre 2005 y 2006 participamos en la construcción del muelle de la Armada del Ecuador (Ecuadorian Navy Pier). El muelle es una pasarela de concreto sobre pilotes que se adentra en el agua y termina en una plataforma de atraque. Fue uno de nuestros primeros proyectos fuera del Perú y demostró nuestra capacidad de llevar equipos y personal especializado a obras portuarias en otros países.",
    year: "2005 – 2006",
    services: [
      "Construcción de muelle sobre pilotes",
      "Cimentación en ambiente marino",
      "Proyecto internacional",
    ],
    cover: "/proyectos/portuaria-muelle-armada-ecuador-2006/1.jpg",
    gallery: [
      "/proyectos/portuaria-muelle-armada-ecuador-2006/1.jpg",
      "/proyectos/portuaria-muelle-armada-ecuador-2006/2.jpg",
    ],
  },
    {
    slug: "portuaria-puerto-hondo-ulyseas-ecuador-2006",
    title: "Muelle Puerto Hondo – Ulyseas",
    category: "portuarias",
    location: "Puerto Hondo, Guayaquil, Ecuador", // 👉 confirmar la ubicación
    summary:
      "Construcción de un muelle sobre pilotes con defensas de atraque en Puerto Hondo, Ecuador.",
    // 👉 Revisar con el área técnica: cliente (Ulyseas), longitud del muelle, número y tipo de pilotes, etc.
    description:
      "Entre 2005 y 2006 participamos en la construcción del muelle de Puerto Hondo para Ulyseas, en Ecuador. El muelle es una plataforma de concreto sobre pilotes, rodeada de manglares, con plataformas de atraque equipadas con defensas para recibir embarcaciones. La obra implicó trabajar en ambiente marino, con equipos y personal especializado en cimentaciones profundas.",
    year: "2005 – 2006",
    services: [
      "Construcción de muelle sobre pilotes",
      "Plataformas de atraque con defensas",
      "Proyecto internacional",
    ],
    cover: "/proyectos/portuaria-puerto-hondo-ulyseas-ecuador-2006/1.jpg",
    gallery: ["/proyectos/portuaria-puerto-hondo-ulyseas-ecuador-2006/1.jpg"],
  },
    {
    slug: "portuaria-muelle-juan-pablo-quay-bayovar-2005",
    title: "Muelle Multipropósito Juan Pablo Quay – Bayóvar",
    category: "portuarias",
    location: "Bayóvar, Sechura, Piura, Perú",
    summary:
      "Construcción del Muelle Multipropósito Juan Pablo Quay, con faja transportadora para el embarque de minerales en Bayóvar.",
    // 👉 Revisar con el área técnica: cliente, longitud del muelle, número y tipo de pilotes, etc.
    description:
      "En 2005 participamos en la construcción del Muelle Multipropósito Juan Pablo Quay, en Bayóvar, Piura. El muelle es una plataforma de concreto sobre pilotes que se adentra en el mar y sostiene una faja transportadora cubierta, que lleva el mineral desde la costa hasta la zona de atraque para cargarlo en las embarcaciones. La obra implicó trabajar en ambiente marino, con equipos y personal especializado en cimentaciones profundas y obras portuarias.",
    year: "2005",
    services: [
      "Construcción de muelle sobre pilotes",
      "Soporte para faja transportadora",
      "Plataforma de atraque y embarque",
    ],
    cover: "/proyectos/portuaria-muelle-juan-pablo-quay-bayovar-2005/1.jpg",
    gallery: [
      "/proyectos/portuaria-muelle-juan-pablo-quay-bayovar-2005/1.jpg",
      "/proyectos/portuaria-muelle-juan-pablo-quay-bayovar-2005/2.jpg",
      "/proyectos/portuaria-muelle-juan-pablo-quay-bayovar-2005/3.jpg",
    ],
  },
    {
    slug: "portuaria-terminal-maritimo-ilo-2009",
    title: "Terminal Marítimo – Ilo",
    category: "portuarias",
    location: "Ilo, Moquegua, Perú",
    summary:
      "Construcción de un terminal marítimo sobre pilotes de acero, con puente de acceso y plataforma de embarque en Ilo.",
    // 👉 Revisar con el área técnica: cliente, longitud del puente, número de pilotes, etc.
    description:
      "Entre 2008 y 2009 participamos en la construcción del Terminal Marítimo de Ilo, en Moquegua. La obra comprende un puente de acceso de estructura metálica sobre pilotes de acero que se adentra en el mar, y una plataforma de embarque al final. Los pilotes se instalaron desde una plataforma de trabajo en el mar, en un tramo de costa expuesto al oleaje, con equipos y personal especializado en obras portuarias.",
    year: "2008 – 2009",
    services: [
      "Hincado de pilotes de acero en el mar",
      "Puente de acceso y plataforma de embarque",
      "Trabajos desde plataforma marina",
    ],
    cover: "/proyectos/portuaria-terminal-maritimo-ilo-2009/1.jpg",
    gallery: [
      "/proyectos/portuaria-terminal-maritimo-ilo-2009/1.jpg",
      "/proyectos/portuaria-terminal-maritimo-ilo-2009/2.jpg",
      "/proyectos/portuaria-terminal-maritimo-ilo-2009/3.jpg",
    ],
  },
    {
    slug: "portuaria-muelle-caleta-la-cruz-tumbes-2011",
    title: "Muelle Caleta La Cruz – Tumbes",
    category: "portuarias",
    location: "Caleta La Cruz, Tumbes, Perú",
    summary:
      "Construcción del muelle de Caleta La Cruz, una plataforma de concreto sobre pilotes para embarcaciones pesqueras en Tumbes.",
    // 👉 Revisar con el área técnica: cliente, longitud del muelle, número y tipo de pilotes, etc.
    description:
      "En 2011 construimos el muelle de Caleta La Cruz, en Tumbes. El muelle es una pasarela y plataforma de concreto sobre pilotes que se adentra en el mar, equipada con bitas de amarre para recibir embarcaciones pesqueras. Los trabajos se realizaron sobre el agua con grúas propias, montadas en la misma estructura conforme avanzaba la obra.",
    year: "2011",
    services: [
      "Construcción de muelle sobre pilotes",
      "Plataforma de atraque con bitas",
      "Trabajos con grúas sobre el muelle",
    ],
    cover: "/proyectos/portuaria-muelle-caleta-la-cruz-tumbes-2011/1.jpg",
    gallery: [
      "/proyectos/portuaria-muelle-caleta-la-cruz-tumbes-2011/1.jpg",
      "/proyectos/portuaria-muelle-caleta-la-cruz-tumbes-2011/3.jpg",
      "/proyectos/portuaria-muelle-caleta-la-cruz-tumbes-2011/2.jpg",
    ],
  },
    {
    slug: "portuaria-muelle-bellavista-cartagena-2011",
    title: "Muelle Bellavista – Cartagena",
    category: "portuarias",
    location: "Cartagena, Colombia",
    summary:
      "Construcción del Muelle Bellavista, un muelle de concreto sobre pilotes para buques de carga en Cartagena, Colombia.",
    // 👉 Revisar con el área técnica: cliente, longitud del muelle, número y tipo de pilotes, etc.
    description:
      "En 2011 participamos en la construcción del Muelle Bellavista, en Cartagena, Colombia. El muelle es una plataforma de concreto sobre pilotes, con defensas y bitas de amarre, preparada para recibir buques de carga en la bahía. Este proyecto amplió nuestra experiencia internacional en obras portuarias, con equipos y personal especializado.",
    year: "2011",
    services: [
      "Construcción de muelle sobre pilotes",
      "Atraque para buques de carga",
      "Proyecto internacional",
    ],
    cover: "/proyectos/portuaria-muelle-bellavista-cartagena-2011/1.jpg",
    gallery: [
      "/proyectos/portuaria-muelle-bellavista-cartagena-2011/1.jpg",
      "/proyectos/portuaria-muelle-bellavista-cartagena-2011/2.jpg",
      "/proyectos/portuaria-muelle-bellavista-cartagena-2011/3.jpg",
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
  
  
  
];