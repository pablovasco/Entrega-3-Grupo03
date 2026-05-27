// SECCIÓN 1D — Esquema de validación JSON Schema para la colección resenas
// Rechaza documentos que no cumplan: calificacion 1-5, texto >= 10 chars, estado enum

use("ISIS2304I33202610");

db.runCommand({
  collMod: "resenas",
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "reserva_id",
        "hotel_id",
        "cliente_id",
        "calificacion",
        "texto",
        "fecha_creacion",
        "estado"
      ],
      properties: {
        reserva_id:     { bsonType: "string" },
        hotel_id:       { bsonType: "string" },
        hotel_nombre:   { bsonType: "string" },
        ciudad:         { bsonType: "string" },
        cliente_id:     { bsonType: "string" },
        calificacion:   { bsonType: "int", minimum: 1, maximum: 5 },
        texto:          { bsonType: "string", minLength: 10 },
        fecha_creacion: { bsonType: "date" },
        estado:         { enum: ["publicada", "eliminada"] },
        destacada:      { bsonType: "bool" },
        respuesta_hotel: {
          bsonType: "object",
          properties: {
            texto:    { bsonType: "string" },
            fecha:    { bsonType: "date" },
            admin_id: { bsonType: "string" }
          }
        },
        votos_utilidad: {
          bsonType: "object",
          properties: {
            total:    { bsonType: "int" },
            usuarios: { bsonType: "array" }
          }
        }
      }
    }
  },
  validationAction: "error"
});

print("Esquema de validación aplicado exitosamente.");
