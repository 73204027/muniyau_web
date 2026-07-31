-- phpMyAdmin SQL Dump
-- Arquitectura de Base de Datos: Sistema Municipal + ML Integration
-- Motor: InnoDB (Soporte transaccional y llaves foráneas)

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "-05:00"; 

-- ==========================================
-- DOMINIO: SEGURIDAD Y CONTROL DE ACCESO
-- ==========================================

CREATE TABLE IF NOT EXISTS `roles` (
  `id_rol` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(50) NOT NULL, 
  `descripcion` VARCHAR(150) DEFAULT NULL,
  `estado` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `areas_municipales` (
  `id_area` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `estado` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tipo_documento` (
  `id_tipo_documento` INT AUTO_INCREMENT PRIMARY KEY,
  `nombre` VARCHAR(100) NOT NULL,
  `estado` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `usuarios` (
  `id_usuario` INT AUTO_INCREMENT PRIMARY KEY,
  `id_rol` INT NOT NULL,
  `id_area` INT DEFAULT NULL, 
  `id_tipo_documento` INT NOT NULL, 
  `numero_documento` VARCHAR(20) UNIQUE NOT NULL,
  `nombres` VARCHAR(100) NOT NULL, 
  `apellido_paterno` VARCHAR(100) DEFAULT NULL, 
  `apellido_materno` VARCHAR(100) DEFAULT NULL,
  `fecha_nacimiento` DATE NOT NULL, 
  `direccion` VARCHAR(255) NOT NULL,
  `celular` VARCHAR(9) NOT NULL,
  `correo` VARCHAR(150) UNIQUE NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `doble_factor_activo` TINYINT(1) DEFAULT 0,
  `estado` TINYINT(1) DEFAULT 1,
  `creado_en` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_rol`) REFERENCES `roles`(`id_rol`),
  FOREIGN KEY (`id_area`) REFERENCES `areas_municipales`(`id_area`),
  FOREIGN KEY (`id_tipo_documento`) REFERENCES `tipo_documento`(`id_tipo_documento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- DOMINIO: CATÁLOGO Y GESTIÓN DE TRÁMITES
-- ==========================================

CREATE TABLE IF NOT EXISTS `catalogo_tramites` (
  `id_catalogo` INT AUTO_INCREMENT PRIMARY KEY,
  `id_area` INT NOT NULL,
  `nombre_tramite` VARCHAR(150) NOT NULL,
  `descripcion_guia` TEXT NOT NULL,
  `requiere_pago` TINYINT(1) DEFAULT 0,
  `complejidad_base` DECIMAL(3,2) DEFAULT 1.00, 
  `estado` TINYINT(1) DEFAULT 1,
  FOREIGN KEY (`id_area`) REFERENCES `areas_municipales`(`id_area`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `tramites` (
  `id_tramite` INT AUTO_INCREMENT PRIMARY KEY,
  `codigo_seguimiento` VARCHAR(20) UNIQUE NOT NULL,
  `id_usuario_solicitante` INT NOT NULL,
  `id_catalogo` INT NOT NULL,
  `estado_actual` ENUM('PENDIENTE', 'EN_REVISION', 'OBSERVADO', 'FINALIZADO', 'RECHAZADO') DEFAULT 'PENDIENTE',
  
  `prioridad_ml` DECIMAL(5,4) DEFAULT NULL, 
  `dias_para_vencimiento` INT DEFAULT NULL,
  `impacto_economico_legal` TINYINT(1) DEFAULT 0,
  `es_vulnerable` TINYINT(1) DEFAULT 0, 
  
  `fecha_creacion` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `fecha_resolucion` TIMESTAMP NULL DEFAULT NULL,
  FOREIGN KEY (`id_usuario_solicitante`) REFERENCES `usuarios`(`id_usuario`),
  FOREIGN KEY (`id_catalogo`) REFERENCES `catalogo_tramites`(`id_catalogo`),
  
  INDEX `idx_ml_features` (`dias_para_vencimiento`, `impacto_economico_legal`, `es_vulnerable`),
  INDEX `idx_estado_prioridad` (`estado_actual`, `prioridad_ml`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `documentos_adjuntos` (
  `id_documento` INT AUTO_INCREMENT PRIMARY KEY,
  `id_tramite` INT NOT NULL,
  `tipo_archivo` ENUM('PDF', 'IMAGEN') NOT NULL,
  `ruta_almacenamiento` VARCHAR(255) NOT NULL,
  `texto_extraido_ocr` TEXT DEFAULT NULL, 
  `fecha_subida` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_tramite`) REFERENCES `tramites`(`id_tramite`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- DOMINIO: ANALÍTICA TRIBUTARIA (RIESGO ML)
-- ==========================================

CREATE TABLE IF NOT EXISTS `deudas_tributarias` (
  `id_deuda` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NOT NULL,
  `codigo_contribuyente` VARCHAR(50) NOT NULL,
  `ubigeo` VARCHAR(6) NOT NULL,
  `tipo_via` VARCHAR(50) DEFAULT NULL,
  `cod_tributo` VARCHAR(10) NOT NULL,
  `tributo_municipal` VARCHAR(100) NOT NULL, 
  `anno_deuda` YEAR NOT NULL,
  `monto_insoluto` DECIMAL(10,2) NOT NULL,
  `monto_reajuste` DECIMAL(10,2) DEFAULT 0.00,
  `costo_emision` DECIMAL(10,2) DEFAULT 0.00,
  `mora` DECIMAL(10,2) DEFAULT 0.00,
  `monto_total` DECIMAL(10,2) NOT NULL,
  `probabilidad_impago_ml` DECIMAL(5,4) DEFAULT NULL, 
  `fecha_corte` DATE NOT NULL,
  `estado_pago` TINYINT(1) DEFAULT 0,
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios`(`id_usuario`),
  
  INDEX `idx_ml_deudas_features` (`anno_deuda`, `monto_total`, `estado_pago`),
  INDEX `idx_riesgo_impago` (`probabilidad_impago_ml`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ==========================================
-- DOMINIO: MOCK APIs EXTERNAS Y SISTEMA
-- ==========================================

CREATE TABLE IF NOT EXISTS `mock_entidades_externas` (
  `numero_documento` VARCHAR(20) PRIMARY KEY,
  `id_tipo_documento` INT NOT NULL,
  `razon_social_o_nombres` VARCHAR(150) NOT NULL,
  `apellido_paterno` VARCHAR(100) DEFAULT NULL,
  `apellido_materno` VARCHAR(100) DEFAULT NULL,
  `fecha_constitucion_nacimiento` DATE NOT NULL,
  `direccion_fiscal` VARCHAR(255) NOT NULL,
  `estado_contribuyente` VARCHAR(20) DEFAULT 'ACTIVO',
  FOREIGN KEY (`id_tipo_documento`) REFERENCES `tipo_documento`(`id_tipo_documento`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `notificaciones` (
  `id_notificacion` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NOT NULL,
  `titulo` VARCHAR(100) NOT NULL,
  `mensaje` TEXT NOT NULL,
  `tipo` ENUM('INFO', 'ALERTA', 'EXITO') DEFAULT 'INFO',
  `leido` TINYINT(1) DEFAULT 0,
  `fecha_envio` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios`(`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `registro_eventos` (
  `id_log` INT AUTO_INCREMENT PRIMARY KEY,
  `id_usuario` INT NULL,
  `accion` VARCHAR(100) NOT NULL,
  `detalle` TEXT NOT NULL,
  `ip_origen` VARCHAR(45) NOT NULL,
  `fecha_registro` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`id_usuario`) REFERENCES `usuarios`(`id_usuario`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

COMMIT;