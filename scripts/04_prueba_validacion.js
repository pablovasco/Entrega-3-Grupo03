// SECCIÓN 6 — Prueba 1: Validación de esquema (RF1/RF2)
// Este documento DEBE FALLAR con MongoServerError: Document failed validation
// Viola dos reglas: calificacion: 10 (máximo es 5) y texto: "Corto" (mínimo 10 chars)

use("ISIS2304I33202610");

db.resenas.insertOne({
  reserva_id: "R999",
  hotel_id: "H001",
  cliente_id: "C001",
  calificacion: NumberInt(10),   // INVÁLIDO: máximo permitido es 5
  texto: "Corto",                 // INVÁLIDO: mínimo 10 caracteres requeridos
  fecha_creacion: new Date(),
  estado: "publicada"
});

// Se espera: MongoServerError: Document failed validation
