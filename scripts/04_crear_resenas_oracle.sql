-- Script Oracle: Crear tabla RESENAS y cargar 20 documentos de prueba
-- Ejecutar en: APEX > SQL Workshop > SQL Commands
-- Schema: CO_B169_SQL_S21_ADMIN

-- 1. Crear tabla RESENAS (estructura SODA compatible)
BEGIN
  EXECUTE IMMEDIATE 'DROP TABLE RESENAS';
EXCEPTION WHEN OTHERS THEN NULL;
END;
/

CREATE TABLE RESENAS (
  ID            VARCHAR2(255)  DEFAULT LOWER(RAWTOHEX(SYS_GUID())) NOT NULL,
  CREATED_ON    TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
  LAST_MODIFIED TIMESTAMP WITH TIME ZONE DEFAULT SYSTIMESTAMP NOT NULL,
  VERSION       VARCHAR2(255)  DEFAULT '1' NOT NULL,
  JSON_DOCUMENT BLOB,
  CONSTRAINT RESENAS_PK PRIMARY KEY (ID),
  CONSTRAINT RESENAS_JSON_CHK CHECK (JSON_DOCUMENT IS JSON)
);
/

-- 2. Insertar 20 documentos de prueba
INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r001',
  TIMESTAMP '2024-01-15 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R001","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C001","calificacion":5,"texto":"Excelente servicio y habitaciones muy comodas","fecha_creacion":"2024-01-15","estado":"publicada","destacada":true,"respuesta_hotel":{"texto":"Gracias por su visita","fecha":"2024-01-16","admin_id":"A001"},"votos_utilidad":{"total":12,"usuarios":["C002","C003"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r002',
  TIMESTAMP '2024-02-10 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R002","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C002","calificacion":4,"texto":"Muy buena ubicacion y excelente atencion del personal","fecha_creacion":"2024-02-10","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Muchas gracias por elegirnos","fecha":"2024-02-11","admin_id":"A001"},"votos_utilidad":{"total":5,"usuarios":["C004"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r003',
  TIMESTAMP '2024-03-20 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R003","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C003","calificacion":5,"texto":"El desayuno buffet fue espectacular, volveria sin duda","fecha_creacion":"2024-03-20","estado":"publicada","destacada":false,"votos_utilidad":{"total":8,"usuarios":["C001","C005"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r004',
  TIMESTAMP '2024-04-05 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R004","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C004","calificacion":3,"texto":"Buenas instalaciones pero el ruido nocturno molesto bastante","fecha_creacion":"2024-04-05","estado":"publicada","destacada":false,"votos_utilidad":{"total":2,"usuarios":[]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r005',
  TIMESTAMP '2024-05-12 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R005","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C005","calificacion":4,"texto":"La piscina y el spa son de primer nivel, muy recomendado","fecha_creacion":"2024-05-12","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Nos alegra que disfrutara nuestras instalaciones","fecha":"2024-05-13","admin_id":"A001"},"votos_utilidad":{"total":6,"usuarios":["C002"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r006',
  TIMESTAMP '2024-06-18 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R006","hotel_id":"H001","hotel_nombre":"Hotel Dann Carlton Bogota","ciudad":"Bogota","cliente_id":"C006","calificacion":5,"texto":"Servicio personalizado e impecable, supero mis expectativas totalmente","fecha_creacion":"2024-06-18","estado":"publicada","destacada":false,"votos_utilidad":{"total":10,"usuarios":["C003","C007"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r007',
  TIMESTAMP '2024-01-22 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R007","hotel_id":"H002","hotel_nombre":"Hotel Dann Norte Bogota","ciudad":"Bogota","cliente_id":"C007","calificacion":2,"texto":"El check-in tardo demasiado y la habitacion no estaba lista","fecha_creacion":"2024-01-22","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Lamentamos el inconveniente, tomaremos medidas","fecha":"2024-01-23","admin_id":"A002"},"votos_utilidad":{"total":4,"usuarios":["C008"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r008',
  TIMESTAMP '2024-03-08 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R008","hotel_id":"H002","hotel_nombre":"Hotel Dann Norte Bogota","ciudad":"Bogota","cliente_id":"C008","calificacion":3,"texto":"Instalaciones correctas pero el servicio puede mejorar bastante","fecha_creacion":"2024-03-08","estado":"publicada","destacada":false,"votos_utilidad":{"total":1,"usuarios":[]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r009',
  TIMESTAMP '2024-05-30 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R009","hotel_id":"H002","hotel_nombre":"Hotel Dann Norte Bogota","ciudad":"Bogota","cliente_id":"C009","calificacion":3,"texto":"Precio elevado para la calidad ofrecida, esperaba mas del hotel","fecha_creacion":"2024-05-30","estado":"eliminada","destacada":false,"votos_utilidad":{"total":0,"usuarios":[]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r010',
  TIMESTAMP '2024-02-14 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R010","hotel_id":"H003","hotel_nombre":"Hotel Dann Carlton Medellin","ciudad":"Medellin","cliente_id":"C010","calificacion":5,"texto":"Vista espectacular de la ciudad desde el piso ejecutivo del hotel","fecha_creacion":"2024-02-14","estado":"publicada","destacada":true,"respuesta_hotel":{"texto":"Gracias por su preferencia, esperamos verle pronto","fecha":"2024-02-15","admin_id":"A003"},"votos_utilidad":{"total":15,"usuarios":["C001","C002","C003"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r011',
  TIMESTAMP '2024-04-19 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R011","hotel_id":"H003","hotel_nombre":"Hotel Dann Carlton Medellin","ciudad":"Medellin","cliente_id":"C011","calificacion":4,"texto":"Excelente restaurante y personal muy amable en todo momento","fecha_creacion":"2024-04-19","estado":"publicada","destacada":false,"votos_utilidad":{"total":7,"usuarios":["C005","C006"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r012',
  TIMESTAMP '2024-07-03 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R012","hotel_id":"H003","hotel_nombre":"Hotel Dann Carlton Medellin","ciudad":"Medellin","cliente_id":"C012","calificacion":5,"texto":"La mejor estadia que he tenido, absolutamente todo perfecto","fecha_creacion":"2024-07-03","estado":"publicada","destacada":false,"votos_utilidad":{"total":9,"usuarios":["C004"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r013',
  TIMESTAMP '2024-03-25 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R013","hotel_id":"H004","hotel_nombre":"Hotel Dann Medellin Centro","ciudad":"Medellin","cliente_id":"C013","calificacion":4,"texto":"Buena relacion calidad-precio, lo recomendaria para viajes de negocios","fecha_creacion":"2024-03-25","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Muchas gracias por su valoracion positiva","fecha":"2024-03-26","admin_id":"A004"},"votos_utilidad":{"total":3,"usuarios":["C014"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r014',
  TIMESTAMP '2024-06-11 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R014","hotel_id":"H004","hotel_nombre":"Hotel Dann Medellin Centro","ciudad":"Medellin","cliente_id":"C014","calificacion":3,"texto":"La ubicacion es centrica pero el parqueadero es muy reducido","fecha_creacion":"2024-06-11","estado":"publicada","destacada":false,"votos_utilidad":{"total":2,"usuarios":[]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r015',
  TIMESTAMP '2024-01-30 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R015","hotel_id":"H005","hotel_nombre":"Hotel Dann Cali","ciudad":"Cali","cliente_id":"C015","calificacion":5,"texto":"Increible experiencia, el personal hizo todo para que me sintiera comodo","fecha_creacion":"2024-01-30","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Es un placer tenerle como huesped, vuelva pronto","fecha":"2024-01-31","admin_id":"A005"},"votos_utilidad":{"total":11,"usuarios":["C001","C016"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r016',
  TIMESTAMP '2024-04-28 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R016","hotel_id":"H005","hotel_nombre":"Hotel Dann Cali","ciudad":"Cali","cliente_id":"C016","calificacion":4,"texto":"Habitaciones amplias y muy limpias, el servicio de spa excelente","fecha_creacion":"2024-04-28","estado":"publicada","destacada":false,"votos_utilidad":{"total":5,"usuarios":["C017"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r017',
  TIMESTAMP '2024-08-15 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R017","hotel_id":"H005","hotel_nombre":"Hotel Dann Cali","ciudad":"Cali","cliente_id":"C017","calificacion":5,"texto":"Perfecto para una escapada romantica, el ambiente es muy especial","fecha_creacion":"2024-08-15","estado":"publicada","destacada":false,"votos_utilidad":{"total":6,"usuarios":["C018"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r018',
  TIMESTAMP '2024-02-22 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R018","hotel_id":"H006","hotel_nombre":"Hotel Dann Cali Norte","ciudad":"Cali","cliente_id":"C018","calificacion":3,"texto":"El hotel cumple lo basico pero le faltan detalles de categoria superior","fecha_creacion":"2024-02-22","estado":"publicada","destacada":false,"votos_utilidad":{"total":1,"usuarios":[]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r019',
  TIMESTAMP '2024-05-07 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R019","hotel_id":"H006","hotel_nombre":"Hotel Dann Cali Norte","ciudad":"Cali","cliente_id":"C019","calificacion":2,"texto":"El aire acondicionado no funciono en toda la noche, muy incomodo","fecha_creacion":"2024-05-07","estado":"publicada","destacada":false,"respuesta_hotel":{"texto":"Pedimos disculpas, ya fue reportado al equipo tecnico","fecha":"2024-05-08","admin_id":"A006"},"votos_utilidad":{"total":4,"usuarios":["C020"]}}')
);

INSERT INTO RESENAS (ID, CREATED_ON, JSON_DOCUMENT) VALUES (
  'r020',
  TIMESTAMP '2024-09-10 00:00:00 America/Bogota',
  UTL_RAW.CAST_TO_RAW('{"reserva_id":"R020","hotel_id":"H006","hotel_nombre":"Hotel Dann Cali Norte","ciudad":"Cali","cliente_id":"C020","calificacion":3,"texto":"Aceptable para la tarifa pagada, el desayuno es la mejor parte","fecha_creacion":"2024-09-10","estado":"publicada","destacada":false,"votos_utilidad":{"total":0,"usuarios":[]}}')
);

COMMIT;
/

SELECT COUNT(*) AS TOTAL FROM RESENAS;
