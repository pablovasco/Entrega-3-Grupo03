// SECCIÓN 4 — Consultas MongoDB RFC1, RFC2, RFC3
// Ejecutar en: MongoDB Compass (Mongosh) o MongoDB Shell

use("ISIS2304I33202610");

// ============================================================
// RFC1 — Top 10 hoteles por calificación promedio
// Documentos: resenas
// Atributos: estado, fecha_creacion, hotel_id, hotel_nombre, ciudad, calificacion
// Agrupación $group + $avg sobre reseñas publicadas en un período definido
// ============================================================

print("=== RFC1: Top 10 hoteles por calificación promedio (año 2024) ===");

db.resenas.aggregate([
  {
    $match: {
      estado: "publicada",
      fecha_creacion: {
        $gte: new Date("2024-01-01"),
        $lte: new Date("2024-12-31")
      }
    }
  },
  {
    $group: {
      _id: "$hotel_id",
      hotel_nombre: { $first: "$hotel_nombre" },
      ciudad: { $first: "$ciudad" },
      promedio_calificacion: { $avg: "$calificacion" },
      total_resenas: { $sum: 1 }
    }
  },
  { $sort: { promedio_calificacion: -1 } },
  { $limit: 10 },
  {
    $project: {
      _id: 0,
      hotel_id: "$_id",
      hotel_nombre: 1,
      ciudad: 1,
      promedio_calificacion: { $round: ["$promedio_calificacion", 2] },
      total_resenas: 1
    }
  }
]);


// ============================================================
// RFC2 — Evolución de reputación de un hotel mes a mes
// Documentos: resenas
// Atributos: hotel_id, estado, fecha_creacion, calificacion
// $group por mes/año usando $month y $year sobre fecha_creacion
// ============================================================

print("=== RFC2: Evolución de reputación mes a mes — Hotel H001 (año 2024) ===");

db.resenas.aggregate([
  {
    $match: {
      hotel_id: "H001",
      estado: "publicada",
      fecha_creacion: {
        $gte: new Date("2024-01-01"),
        $lte: new Date("2024-12-31")
      }
    }
  },
  {
    $group: {
      _id: {
        mes: { $month: "$fecha_creacion" },
        anio: { $year: "$fecha_creacion" }
      },
      promedio_calificacion: { $avg: "$calificacion" },
      total_resenas: { $sum: 1 }
    }
  },
  { $sort: { "_id.anio": 1, "_id.mes": 1 } },
  {
    $project: {
      _id: 0,
      anio: "$_id.anio",
      mes: "$_id.mes",
      promedio_calificacion: { $round: ["$promedio_calificacion", 2] },
      total_resenas: 1
    }
  }
]);


// ============================================================
// RFC3 — Perfil comparativo de hoteles por ciudad
// Documentos: resenas
// Atributos: ciudad, hotel_id, hotel_nombre, calificacion, respuesta_hotel, destacada, estado
// Doble $group: primero por hotel (métricas individuales), luego por ciudad (promedio global)
// $unwind + $addFields para comparar cada hotel contra el promedio de la ciudad
// ============================================================

print("=== RFC3: Perfil comparativo de hoteles — Ciudad: Bogotá ===");

db.resenas.aggregate([
  {
    $match: {
      estado: "publicada",
      ciudad: "Bogotá"
    }
  },
  {
    $group: {
      _id: "$hotel_id",
      hotel_nombre: { $first: "$hotel_nombre" },
      promedio_calificacion: { $avg: "$calificacion" },
      total_resenas: { $sum: 1 },
      con_respuesta: {
        $sum: { $cond: [{ $gt: ["$respuesta_hotel", null] }, 1, 0] }
      },
      destacadas: {
        $sum: { $cond: ["$destacada", 1, 0] }
      }
    }
  },
  {
    $addFields: {
      pct_con_respuesta: {
        $round: [
          { $multiply: [{ $divide: ["$con_respuesta", "$total_resenas"] }, 100] },
          1
        ]
      },
      pct_destacadas: {
        $round: [
          { $multiply: [{ $divide: ["$destacadas", "$total_resenas"] }, 100] },
          1
        ]
      }
    }
  },
  {
    $group: {
      _id: null,
      hoteles: { $push: "$$ROOT" },
      promedio_ciudad: { $avg: "$promedio_calificacion" }
    }
  },
  { $unwind: "$hoteles" },
  {
    $addFields: {
      "hoteles.bajo_promedio_ciudad": {
        $lt: ["$hoteles.promedio_calificacion", "$promedio_ciudad"]
      },
      "hoteles.promedio_ciudad": { $round: ["$promedio_ciudad", 2] }
    }
  },
  { $replaceRoot: { newRoot: "$hoteles" } },
  { $sort: { promedio_calificacion: -1 } }
]);
