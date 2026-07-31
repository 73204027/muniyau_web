START TRANSACTION;
SET time_zone = "-05:00";

-- =========================================================
-- CATÁLOGOS BASE
-- =========================================================

INSERT INTO `tipo_documento` (`id_tipo_documento`, `nombre`, `estado`) VALUES
(1, 'DNI', 1),
(4, 'Carné de Extranjería', 1),
(6, 'RUC', 1);

INSERT INTO `roles` (`id_rol`, `nombre`, `descripcion`, `estado`) VALUES
(1, 'Ciudadano', 'Persona natural que solicita servicios municipales', 1),
(2, 'Funcionario', 'Empleado del municipio encargado de procesar trámites', 1),
(3, 'Administrador', 'Usuario con permisos de administración del sistema', 1);

INSERT INTO `areas_municipales` (`id_area`, `nombre`, `estado`) VALUES
(1, 'Desarrollo Urbano', 1),
(2, 'Registro Civil', 1),
(3, 'Seguridad Ciudadana', 1),
(4, 'Infracciones y Multas', 1),
(5, 'Administración Tributaria', 1);

-- =========================================================
-- USUARIOS
-- =========================================================

INSERT INTO `usuarios`
(`id_usuario`, `id_rol`, `id_area`, `id_tipo_documento`, `numero_documento`, `nombres`, `apellido_paterno`, `apellido_materno`, `fecha_nacimiento`, `direccion`, `celular`, `correo`, `password_hash`)
VALUES
(1, 1, NULL, 1, '23924899', 'Ana María', 'García', 'López', '1990-05-15', 'Calle Falsa 123 - Yauyos', '912345678', 'ana.maria.garcia.lopez@example.com', '$2y$10$demoAnaMariaHash000000000000000000000000000'),
(2, 2, 1,    1, '73204027', 'Marcelo Domingo', 'Arzubialde', 'Rodríguez', '2004-01-24', 'Jr. Nowhere 456 - Yauyos', '937186305', '1136254.senati.pe@gmail.com', '$2y$10$demoMarceloHash000000000000000000000000000'),
(3, 3, NULL, 1, '74821891', 'Jefrey', 'Vargas', 'Pedraza', '2005-03-13', 'Av. Nose 123 - Yauyos', '987654321', 'jefrey_el_admin@muni.gob.pe', '$2y$10$demoJefreyHash000000000000000000000000000'),

(4, 1, NULL, 1, '46891234', 'Rosa Elena', 'Rojas', 'Huamán', '1988-09-02', 'Av. Los Pinos 145 - Yauyos', '941120334', 'rosa.elena.rojas@example.com', '$2y$10$demoRosaHash000000000000000000000000000'),
(5, 1, NULL, 1, '47120398', 'Luis Alberto', 'Quispe', 'Sosa', '1979-11-18', 'Jr. Libertad 230 - Yauyos', '966231145', 'luis.alberto.quispe@example.com', '$2y$10$demoLuisHash000000000000000000000000000'),
(6, 1, NULL, 1, '45789216', 'Carmen Patricia', 'Núñez', 'León', '1995-02-26', 'Calle Comercio 78 - Yauyos', '957440218', 'carmen.patricia.nunez@example.com', '$2y$10$demoCarmenHash000000000000000000000000000'),
(7, 1, NULL, 1, '48932177', 'José Miguel', 'Salazar', 'Peña', '1983-07-09', 'Psje. Santa Rosa 54 - Yauyos', '923678441', 'jose.miguel.salazar@example.com', '$2y$10$demoJoseHash000000000000000000000000000'),
(8, 1, NULL, 1, '43678125', 'Verónica Milagros', 'Torres', 'Díaz', '1992-12-04', 'Av. Grau 980 - Yauyos', '954332190', 'veronica.milagros.torres@example.com', '$2y$10$demoVeronicaHash000000000000000000000000000'),
(9, 1, NULL, 1, '47856412', 'Víctor Raúl', 'Paredes', 'Cárdenas', '1986-04-21', 'Jr. San Martín 412 - Yauyos', '918765432', 'victor.raul.paredes@example.com', '$2y$10$demoVictorHash000000000000000000000000000'),
(10, 1, NULL, 1, '42567389', 'Patricia Andrea', 'Chávez', 'Ríos', '1998-10-30', 'Av. Progreso 67 - Yauyos', '936781209', 'patricia.andrea.chavez@example.com', '$2y$10$demoPatriciaHash000000000000000000000000000'),
(11, 1, NULL, 1, '46219873', 'Henry Iván', 'Valdivia', 'Ramos', '1975-06-12', 'Calle 28 de Julio 301 - Yauyos', '998712340', 'henry.ivan.valdivia@example.com', '$2y$10$demoHenryHash000000000000000000000000000'),
(12, 1, NULL, 1, '49587126', 'Flor de María', 'Castillo', 'Tello', '1991-01-08', 'Jr. Arequipa 119 - Yauyos', '934118877', 'flor.demaria.castillo@example.com', '$2y$10$demoFlorHash000000000000000000000000000');

-- =========================================================
-- PADRÓN / MOCK ENTIDADES EXTERNAS
-- =========================================================

INSERT INTO `mock_entidades_externas`
(`numero_documento`, `id_tipo_documento`, `razon_social_o_nombres`, `apellido_paterno`, `apellido_materno`, `fecha_constitucion_nacimiento`, `direccion_fiscal`, `estado_contribuyente`)
VALUES
('23924899', 1, 'Ana María', 'García', 'López', '1990-05-15', 'Calle Falsa 123 - Yauyos', 'ACTIVO'),
('73204027', 1, 'Marcelo Domingo', 'Arzubialde', 'Rodríguez', '2004-01-24', 'Jr. Nowhere 456 - Yauyos', 'ACTIVO'),
('74821891', 1, 'Jefrey', 'Vargas', 'Pedraza', '2005-03-13', 'Av. Nose 123 - Yauyos', 'ACTIVO'),
('20131376503', 6, 'SERVICIO NACIONAL DE ADIESTRAMIENTO EN TRABAJO INDUSTRIAL - SENATI', NULL, NULL, '1961-12-19', 'Av. Alfredo Mendiola 3520, Independencia, Lima', 'ACTIVO');
-- ==========================================
-- INSERTS: MOCK APIs EXTERNAS Y SISTEMA
-- ==========================================

INSERT IGNORE INTO `mock_entidades_externas` 
    (`numero_documento`, `id_tipo_documento`, `razon_social_o_nombres`, `apellido_paterno`, `apellido_materno`, `fecha_constitucion_nacimiento`, `direccion_fiscal`, `estado_contribuyente`) 
VALUES
    -- ==========================================
    -- Usuarios base (Proporcionados en el CSV)
    -- ==========================================
    ('20131376503', 6, 'SERVICIO NACIONAL DE ADIESTRAMIENTO EN TRABAJO INDUSTRIAL - SENATI', NULL, NULL, '1961-12-19', 'Av. Alfredo Mendiola 3520, Independencia, Lima', 'ACTIVO'),
    ('23924899', 1, 'Ana María', 'García', 'López', '1990-05-15', 'Calle Falsa 123 - Yauyos', 'ACTIVO'),
    ('73204027', 1, 'Marcelo Domingo', 'Arzubialde', 'Rodríguez', '2004-01-24', 'Jr. Nowhere 456 - Yauyos', 'ACTIVO'),
    ('74821891', 1, 'Jefrey', 'Vargas', 'Pedraza', '2005-03-13', 'Av. Nose 123 - Yauyos', 'ACTIVO'),
    
    -- ==========================================
    -- Entidades adicionales (Para validación de nuevos registros)
    -- ==========================================
    ('45123678', 1, 'Juan Carlos', 'Pérez', 'Gómez', '1985-08-22', 'Av. Larco 123 - Miraflores', 'ACTIVO'),
    ('71234567', 1, 'Lucía', 'Fernández', 'Díaz', '1998-11-05', 'Jr. Puno 456 - Cercado de Lima', 'ACTIVO'),
    ('20555444333', 6, 'INVERSIONES TECNOLOGICAS SAC', NULL, NULL, '2015-05-20', 'Ca. Las Begonias 789 - San Isidro', 'ACTIVO'),
    ('10293847', 1, 'Roberto', 'Sánchez', 'Ramírez', '1975-02-14', 'Av. Brasil 1020 - Breña', 'ACTIVO'),
    ('70112233', 1, 'Camila', 'Vera', 'Salas', '2001-09-30', 'Av. Javier Prado Este 456 - San Borja', 'ACTIVO');


-- ==========================================
-- ACTUALIZACIÓN: ENTIDADES EXTERNAS DESDE USUARIOS REGISTRADOS
-- ==========================================

INSERT IGNORE INTO `mock_entidades_externas` 
    (`numero_documento`, `id_tipo_documento`, `razon_social_o_nombres`, `apellido_paterno`, `apellido_materno`, `fecha_constitucion_nacimiento`, `direccion_fiscal`, `estado_contribuyente`) 
VALUES
    ('46891234', 1, 'Rosa Elena', 'Rojas', 'Huamán', '1988-09-02', 'Av. Los Pinos 145 - Yauyos', 'ACTIVO'),
    ('47120398', 1, 'Luis Alberto', 'Quispe', 'Sosa', '1979-11-18', 'Jr. Libertad 230 - Yauyos', 'ACTIVO'),
    ('45789216', 1, 'Carmen Patricia', 'Núñez', 'León', '1995-02-26', 'Calle Comercio 78 - Yauyos', 'ACTIVO'),
    ('48932177', 1, 'José Miguel', 'Salazar', 'Peña', '1983-07-09', 'Psje. Santa Rosa 54 - Yauyos', 'ACTIVO'),
    ('43678125', 1, 'Verónica Milagros', 'Torres', 'Díaz', '1992-12-04', 'Av. Grau 980 - Yauyos', 'ACTIVO'),
    ('47856412', 1, 'Víctor Raúl', 'Paredes', 'Cárdenas', '1986-04-21', 'Jr. San Martín 412 - Yauyos', 'ACTIVO'),
    ('42567389', 1, 'Patricia Andrea', 'Chávez', 'Ríos', '1998-10-30', 'Av. Progreso 67 - Yauyos', 'ACTIVO'),
    ('46219873', 1, 'Henry Iván', 'Valdivia', 'Ramos', '1975-06-12', 'Calle 28 de Julio 301 - Yauyos', 'ACTIVO'),
    ('49587126', 1, 'Flor de María', 'Castillo', 'Tello', '1991-01-08', 'Jr. Arequipa 119 - Yauyos', 'ACTIVO');
-- =========================================================
-- CATÁLOGO DE TRÁMITES
-- =========================================================

INSERT INTO `catalogo_tramites`
(`id_catalogo`, `id_area`, `nombre_tramite`, `descripcion_guia`, `requiere_pago`, `complejidad_base`, `estado`)
VALUES
(1, 1, 'Licencias de Edificación', 'Trámite para la aprobación de proyectos de construcción urbana.', 1, 1.50, 1),
(2, 1, 'Conformidad de Obra', 'Verificación final de obra para acreditar que la construcción coincide con lo aprobado.', 1, 1.00, 1),

(3, 2, 'Matrimonio Civil', 'Solicitud y programación de matrimonio civil en sede municipal.', 1, 1.00, 1),
(4, 2, 'Separación Convencional', 'Procedimiento administrativo para separación convencional de cónyuges.', 1, 1.00, 1),
(5, 2, 'Partida de Nacimiento', 'Emisión de copia certificada de partida de nacimiento.', 1, 1.00, 1),
(6, 2, 'Acta de Matrimonio', 'Emisión de copia certificada de acta de matrimonio.', 1, 1.00, 1),
(7, 2, 'Acta de Defunción', 'Emisión de copia certificada de acta de defunción.', 1, 1.00, 1),

(8, 3, 'Reportes de incidencias', 'Registro de incidentes vecinales, alteraciones del orden y alertas ciudadanas.', 0, 1.00, 1),

(9, 4, 'Pago de papeleta', 'Pago de papeletas por infracciones de tránsito o faltas administrativas.', 1, 1.00, 1),
(10, 4, 'Multas administrativas', 'Pago de multas administrativas impuestas por la municipalidad.', 1, 1.00, 1);

-- =========================================================
-- TRÁMITES HISTÓRICOS (USANDO EXACTAMENTE TUS 10 PRIMERAS FILAS)
-- orden de features: complejidad_base, dias_para_vencimiento, impacto_economico_legal, es_vulnerable, prioridad_ml
-- =========================================================

INSERT INTO `tramites`
(`id_tramite`, `codigo_seguimiento`, `id_usuario_solicitante`, `id_catalogo`, `estado_actual`, `prioridad_ml`, `dias_para_vencimiento`, `impacto_economico_legal`, `es_vulnerable`, `fecha_creacion`, `fecha_resolucion`)
VALUES
(1,  'YAU-TRM-2026-0001', 1,  1,  'PENDIENTE',     0.8180931006413124,  2, 1, 1, '2026-06-01 08:15:00', NULL),
(2,  'YAU-TRM-2026-0002', 4,  2,  'EN_REVISION',   0.5702161552471786, 10, 1, 0, '2026-06-01 09:20:00', NULL),
(3,  'YAU-TRM-2026-0003', 5,  3,  'OBSERVADO',     0.6527776793996260,  1, 0, 1, '2026-06-02 10:05:00', NULL),
(4,  'YAU-TRM-2026-0004', 6,  4,  'FINALIZADO',    0.3842149747386807,  3, 0, 0, '2026-06-02 11:10:00', '2026-06-05 16:30:00'),
(5,  'YAU-TRM-2026-0005', 7,  5,  'FINALIZADO',    0.3928375678124311,  0, 0, 0, '2026-06-03 08:40:00', '2026-06-04 14:00:00'),
(6,  'YAU-TRM-2026-0006', 8,  6,  'PENDIENTE',     0.3023051980799758, 15, 0, 0, '2026-06-03 09:05:00', NULL),
(7,  'YAU-TRM-2026-0007', 9,  7,  'EN_REVISION',   0.4516003174723973,  3, 0, 0, '2026-06-03 12:15:00', NULL),
(8,  'YAU-TRM-2026-0008', 10, 8,  'OBSERVADO',     0.5769494814324274,  8, 0, 1, '2026-06-04 08:10:00', NULL),
(9,  'YAU-TRM-2026-0009', 11, 9,  'FINALIZADO',    0.2296286933680017, 25, 0, 0, '2026-06-04 10:25:00', '2026-06-08 18:20:00'),
(10, 'YAU-TRM-2026-0010', 12, 10, 'PENDIENTE',     0.6164222495969293,  2, 1, 0, '2026-06-05 09:00:00', NULL);

-- =========================================================
-- DOCUMENTOS ADJUNTOS
-- =========================================================

INSERT INTO `documentos_adjuntos`
(`id_documento`, `id_tramite`, `tipo_archivo`, `ruta_almacenamiento`, `texto_extraido_ocr`, `fecha_subida`)
VALUES
(1, 1,  'PDF',    '/storage/tramites/YAU-TRM-2026-0001/licencia_edificacion.pdf',      'Solicitud de licencia de edificación y declaración jurada.', '2026-06-01 08:17:00'),
(2, 2,  'PDF',    '/storage/tramites/YAU-TRM-2026-0002/conformidad_obra.pdf',          'Informe final de obra, planos aprobados y conformidad técnica.', '2026-06-01 09:22:00'),
(3, 3,  'IMAGEN', '/storage/tramites/YAU-TRM-2026-0003/matrimonio_civil.jpg',          'DNI de contrayentes y solicitud de matrimonio civil.', '2026-06-02 10:08:00'),
(4, 4,  'PDF',    '/storage/tramites/YAU-TRM-2026-0004/separacion_convencional.pdf',   'Expediente de separación convencional presentado.', '2026-06-02 11:12:00'),
(5, 5,  'IMAGEN', '/storage/tramites/YAU-TRM-2026-0005/partida_nacimiento.png',        'Solicitud de copia certificada de partida de nacimiento.', '2026-06-03 08:45:00'),
(6, 6,  'PDF',    '/storage/tramites/YAU-TRM-2026-0006/acta_matrimonio.pdf',           'Solicitud de acta de matrimonio y comprobante.', '2026-06-03 09:08:00'),
(7, 7,  'PDF',    '/storage/tramites/YAU-TRM-2026-0007/acta_defuncion.pdf',            'Solicitud de acta de defunción para trámite notarial.', '2026-06-03 12:19:00'),
(8, 8,  'IMAGEN', '/storage/tramites/YAU-TRM-2026-0008/reporte_incidencias.jpg',       'Reporte vecinal de incidencia por ruido y alteración del orden.', '2026-06-04 08:13:00'),
(9, 9,  'PDF',    '/storage/tramites/YAU-TRM-2026-0009/pago_papeleta.pdf',             'Copia de papeleta y constancia de pago.', '2026-06-04 10:29:00'),
(10, 10, 'PDF',   '/storage/tramites/YAU-TRM-2026-0010/multa_administrativa.pdf',      'Resolución de multa administrativa y cargo de notificación.', '2026-06-05 09:03:00');

-- =========================================================
-- DEUDAS TRIBUTARIAS HISTÓRICAS
-- orden de features del modelo:
-- antiguedad_anios, monto_total, mora, es_persona_juridica, es_arbitrio, probabilidad_impago
-- =========================================================

INSERT INTO `deudas_tributarias`
(`id_deuda`, `id_usuario`, `codigo_contribuyente`, `ubigeo`, `tipo_via`, `cod_tributo`, `tributo_municipal`, `anno_deuda`, `monto_insoluto`, `monto_reajuste`, `costo_emision`, `mora`, `monto_total`, `probabilidad_impago_ml`, `fecha_corte`, `estado_pago`)
VALUES
(1,  1,  'CONT-2026-0001', '150930', 'AVENIDA', 'ARB', 'Arbitrios Municipales 2023', 2023,  500.98, 0.00, 15.00, 190.96,  706.94, 0.3884, '2026-06-01', 1),
(2,  4,  'CONT-2026-0002', '150930', 'JR',      'ARB', 'Arbitrios Municipales 2022', 2022, 3524.75, 0.00, 15.00, 1690.05, 5229.81, 0.8482, '2026-06-01', 0),
(3,  5,  'CONT-2026-0003', '150930', 'CALLE',   'ARB', 'Arbitrios Municipales 2024', 2024, 2909.35, 0.00, 15.00, 753.37,  3677.72, 0.5398, '2026-06-01', 0),
(4,  6,  'CONT-2026-0004', '150930', 'AVENIDA', 'ARB', 'Arbitrios Municipales 2022', 2022,  245.39, 0.00, 15.00, 112.31,   372.71, 0.4881, '2026-06-01', 1),
(5,  7,  'CONT-2026-0005', '150930', 'PASAJE',  'ARB', 'Arbitrios Municipales 2022', 2022, 1639.43, 0.00, 15.00, 772.85,  2427.28, 0.4570, '2026-06-01', 1),
(6,  8,  'CONT-2026-0006', '150930', 'CALLE',   'ARB', 'Arbitrios Municipales 2025', 2025, 4306.90, 0.00, 15.00, 558.03,  4879.92, 0.5203, '2026-06-01', 0),
(7,  9,  'CONT-2026-0007', '150930', 'JR',      'ARB', 'Arbitrios Municipales 2024', 2024, 2266.79, 0.00, 15.00, 587.15,  2868.94, 0.4877, '2026-06-01', 0),
(8, 10,  'CONT-2026-0008', '150930', 'AVENIDA', 'ARB', 'Arbitrios Municipales 2024', 2024, 1964.30, 0.00, 15.00, 488.94,  2468.24, 0.4333, '2026-06-01', 1),
(9, 11,  'CONT-2026-0009', '150930', 'CALLE',   'ARB', 'Arbitrios Municipales 2024', 2024, 2075.92, 0.00, 15.00, 533.99,  2624.91, 0.3222, '2026-06-01', 1),
(10, 12, 'CONT-2026-0010', '150930', 'PASAJE',  'ARB', 'Arbitrios Municipales 2022', 2022,  963.71, 0.00, 15.00, 424.53,  1403.24, 0.3934, '2026-06-01', 0);

-- =========================================================
-- NOTIFICACIONES
-- =========================================================

INSERT INTO `notificaciones`
(`id_notificacion`, `id_usuario`, `titulo`, `mensaje`, `tipo`, `leido`, `fecha_envio`)
VALUES
(1, 1, 'Pago de arbitrios registrado', 'Su pago demo fue registrado correctamente en el sistema.', 'EXITO', 1, '2026-06-01 18:05:00'),
(2, 2, 'Nuevo trámite en bandeja', 'Se asignaron trámites de Desarrollo Urbano para revisión.', 'INFO', 0, '2026-06-02 08:00:00'),
(3, 3, 'Acceso administrativo verificado', 'Su sesión de administrador fue validada correctamente.', 'EXITO', 1, '2026-06-02 08:03:00'),
(4, 6, 'Trámite observado', 'Revise los documentos faltantes en su expediente.', 'ALERTA', 0, '2026-06-03 17:20:00');

-- =========================================================
-- REGISTRO DE EVENTOS
-- =========================================================

INSERT INTO `registro_eventos`
(`id_log`, `id_usuario`, `accion`, `detalle`, `ip_origen`, `fecha_registro`)
VALUES
(1, 1, 'Inicio de sesión', 'Acceso al portal ciudadano', '192.168.1.10', '2026-06-01 08:14:00'),
(2, 2, 'Revisión de trámite', 'Revisión de expediente de Desarrollo Urbano', '192.168.1.11', '2026-06-01 09:25:00'),
(3, 3, 'Administración del sistema', 'Actualización de catálogos y permisos', '192.168.1.12', '2026-06-02 08:04:00'),
(4, 1, 'Pago simulado', 'Pago exitoso de arbitrios con tarjeta demo', '192.168.1.10', '2026-06-01 18:04:30');


COMMIT;