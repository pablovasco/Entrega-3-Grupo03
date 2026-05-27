// SECCIÓN 6 — Prueba 2: Inserción de datos suficientes para RFC1, RFC2, RFC3
// 20 documentos distribuidos en 6 hoteles de 3 ciudades (Bogotá, Medellín, Cali)
// Reseñas en distintos meses de 2024, algunas con respuesta, algunas destacadas

use("ISIS2304I33202610");

db.resenas.insertMany([
  // === HOTEL H001 — Hotel Dann Carlton Bogotá (Bogotá) ===
  {
    reserva_id: "R001", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C001", calificacion: NumberInt(5),
    texto: "Excelente servicio y habitaciones muy cómodas",
    fecha_creacion: new Date("2024-01-15"), estado: "publicada",
    destacada: true,
    respuesta_hotel: { texto: "Gracias por su visita", fecha: new Date("2024-01-16"), admin_id: "A001" },
    votos_utilidad: { total: NumberInt(12), usuarios: ["C002", "C003"] }
  },
  {
    reserva_id: "R002", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C002", calificacion: NumberInt(4),
    texto: "Muy buena ubicación y excelente atención del personal",
    fecha_creacion: new Date("2024-02-10"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Muchas gracias por elegirnos", fecha: new Date("2024-02-11"), admin_id: "A001" },
    votos_utilidad: { total: NumberInt(5), usuarios: ["C004"] }
  },
  {
    reserva_id: "R003", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C003", calificacion: NumberInt(5),
    texto: "El desayuno buffet fue espectacular, volvería sin duda",
    fecha_creacion: new Date("2024-03-20"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(8), usuarios: ["C001", "C005"] }
  },
  {
    reserva_id: "R004", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C004", calificacion: NumberInt(3),
    texto: "Buenas instalaciones pero el ruido nocturno molestó bastante",
    fecha_creacion: new Date("2024-04-05"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(2), usuarios: [] }
  },
  {
    reserva_id: "R005", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C005", calificacion: NumberInt(4),
    texto: "La piscina y el spa son de primer nivel, muy recomendado",
    fecha_creacion: new Date("2024-05-12"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Nos alegra que disfrutara nuestras instalaciones", fecha: new Date("2024-05-13"), admin_id: "A001" },
    votos_utilidad: { total: NumberInt(6), usuarios: ["C002"] }
  },
  {
    reserva_id: "R006", hotel_id: "H001",
    hotel_nombre: "Hotel Dann Carlton Bogotá", ciudad: "Bogotá",
    cliente_id: "C006", calificacion: NumberInt(5),
    texto: "Servicio personalizado e impecable, superó mis expectativas totalmente",
    fecha_creacion: new Date("2024-06-18"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(10), usuarios: ["C003", "C007"] }
  },

  // === HOTEL H002 — Hotel Dann Norte Bogotá (Bogotá) ===
  {
    reserva_id: "R007", hotel_id: "H002",
    hotel_nombre: "Hotel Dann Norte Bogotá", ciudad: "Bogotá",
    cliente_id: "C007", calificacion: NumberInt(2),
    texto: "El check-in tardó demasiado y la habitación no estaba lista",
    fecha_creacion: new Date("2024-01-22"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Lamentamos el inconveniente, tomaremos medidas", fecha: new Date("2024-01-23"), admin_id: "A002" },
    votos_utilidad: { total: NumberInt(4), usuarios: ["C008"] }
  },
  {
    reserva_id: "R008", hotel_id: "H002",
    hotel_nombre: "Hotel Dann Norte Bogotá", ciudad: "Bogotá",
    cliente_id: "C008", calificacion: NumberInt(3),
    texto: "Instalaciones correctas pero el servicio puede mejorar bastante",
    fecha_creacion: new Date("2024-03-08"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(1), usuarios: [] }
  },
  {
    reserva_id: "R009", hotel_id: "H002",
    hotel_nombre: "Hotel Dann Norte Bogotá", ciudad: "Bogotá",
    cliente_id: "C009", calificacion: NumberInt(3),
    texto: "Precio elevado para la calidad ofrecida, esperaba más del hotel",
    fecha_creacion: new Date("2024-05-30"), estado: "eliminada",
    destacada: false,
    votos_utilidad: { total: NumberInt(0), usuarios: [] }
  },

  // === HOTEL H003 — Hotel Dann Carlton Medellín (Medellín) ===
  {
    reserva_id: "R010", hotel_id: "H003",
    hotel_nombre: "Hotel Dann Carlton Medellín", ciudad: "Medellín",
    cliente_id: "C010", calificacion: NumberInt(5),
    texto: "Vista espectacular de la ciudad desde el piso ejecutivo del hotel",
    fecha_creacion: new Date("2024-02-14"), estado: "publicada",
    destacada: true,
    respuesta_hotel: { texto: "Gracias por su preferencia, esperamos verle pronto", fecha: new Date("2024-02-15"), admin_id: "A003" },
    votos_utilidad: { total: NumberInt(15), usuarios: ["C001", "C002", "C003"] }
  },
  {
    reserva_id: "R011", hotel_id: "H003",
    hotel_nombre: "Hotel Dann Carlton Medellín", ciudad: "Medellín",
    cliente_id: "C011", calificacion: NumberInt(4),
    texto: "Excelente restaurante y personal muy amable en todo momento",
    fecha_creacion: new Date("2024-04-19"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(7), usuarios: ["C005", "C006"] }
  },
  {
    reserva_id: "R012", hotel_id: "H003",
    hotel_nombre: "Hotel Dann Carlton Medellín", ciudad: "Medellín",
    cliente_id: "C012", calificacion: NumberInt(5),
    texto: "La mejor estadía que he tenido, absolutamente todo perfecto",
    fecha_creacion: new Date("2024-07-03"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(9), usuarios: ["C004"] }
  },

  // === HOTEL H004 — Hotel Dann Medellín Centro (Medellín) ===
  {
    reserva_id: "R013", hotel_id: "H004",
    hotel_nombre: "Hotel Dann Medellín Centro", ciudad: "Medellín",
    cliente_id: "C013", calificacion: NumberInt(4),
    texto: "Buena relación calidad-precio, lo recomendaría para viajes de negocios",
    fecha_creacion: new Date("2024-03-25"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Muchas gracias por su valoración positiva", fecha: new Date("2024-03-26"), admin_id: "A004" },
    votos_utilidad: { total: NumberInt(3), usuarios: ["C014"] }
  },
  {
    reserva_id: "R014", hotel_id: "H004",
    hotel_nombre: "Hotel Dann Medellín Centro", ciudad: "Medellín",
    cliente_id: "C014", calificacion: NumberInt(3),
    texto: "La ubicación es céntrica pero el parqueadero es muy reducido",
    fecha_creacion: new Date("2024-06-11"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(2), usuarios: [] }
  },

  // === HOTEL H005 — Hotel Dann Cali (Cali) ===
  {
    reserva_id: "R015", hotel_id: "H005",
    hotel_nombre: "Hotel Dann Cali", ciudad: "Cali",
    cliente_id: "C015", calificacion: NumberInt(5),
    texto: "Increíble experiencia, el personal hizo todo para que me sintiera cómodo",
    fecha_creacion: new Date("2024-01-30"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Es un placer tenerle como huésped, vuelva pronto", fecha: new Date("2024-01-31"), admin_id: "A005" },
    votos_utilidad: { total: NumberInt(11), usuarios: ["C001", "C016"] }
  },
  {
    reserva_id: "R016", hotel_id: "H005",
    hotel_nombre: "Hotel Dann Cali", ciudad: "Cali",
    cliente_id: "C016", calificacion: NumberInt(4),
    texto: "Habitaciones amplias y muy limpias, el servicio de spa excelente",
    fecha_creacion: new Date("2024-04-28"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(5), usuarios: ["C017"] }
  },
  {
    reserva_id: "R017", hotel_id: "H005",
    hotel_nombre: "Hotel Dann Cali", ciudad: "Cali",
    cliente_id: "C017", calificacion: NumberInt(5),
    texto: "Perfecto para una escapada romántica, el ambiente es muy especial",
    fecha_creacion: new Date("2024-08-15"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(6), usuarios: ["C018"] }
  },

  // === HOTEL H006 — Hotel Dann Cali Norte (Cali) ===
  {
    reserva_id: "R018", hotel_id: "H006",
    hotel_nombre: "Hotel Dann Cali Norte", ciudad: "Cali",
    cliente_id: "C018", calificacion: NumberInt(3),
    texto: "El hotel cumple lo básico pero le faltan detalles de categoría superior",
    fecha_creacion: new Date("2024-02-22"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(1), usuarios: [] }
  },
  {
    reserva_id: "R019", hotel_id: "H006",
    hotel_nombre: "Hotel Dann Cali Norte", ciudad: "Cali",
    cliente_id: "C019", calificacion: NumberInt(2),
    texto: "El aire acondicionado no funcionó en toda la noche, muy incómodo",
    fecha_creacion: new Date("2024-05-07"), estado: "publicada",
    destacada: false,
    respuesta_hotel: { texto: "Pedimos disculpas, ya fue reportado al equipo técnico", fecha: new Date("2024-05-08"), admin_id: "A006" },
    votos_utilidad: { total: NumberInt(4), usuarios: ["C020"] }
  },
  {
    reserva_id: "R020", hotel_id: "H006",
    hotel_nombre: "Hotel Dann Cali Norte", ciudad: "Cali",
    cliente_id: "C020", calificacion: NumberInt(3),
    texto: "Aceptable para la tarifa pagada, el desayuno es la mejor parte",
    fecha_creacion: new Date("2024-09-10"), estado: "publicada",
    destacada: false,
    votos_utilidad: { total: NumberInt(0), usuarios: [] }
  }
]);

print("20 documentos de prueba insertados exitosamente.");
