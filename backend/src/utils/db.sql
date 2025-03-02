DROP DATABASE app;

CREATE DATABASE app;

USE app;

-- USER
CREATE TABLE `user` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `username` varchar(70) NOT NULL, -- Obligatorio
  `password` varchar(200) NOT NULL, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `first_second_name` varchar(50) DEFAULT NULL,
  `email` varchar(50) NOT NULL, -- Obligatorio
  `role` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  UNIQUE(`username`)
);

-- ORGANIZATION
CREATE TABLE `organization` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(70) NOT NULL, -- Obligatorio
  `description` varchar(200) DEFAULT NULL,
  `country` varchar(20) NOT NULL, -- Obligatorio
  `sector` varchar(50) NOT NULL, -- Obligatorio
  `rangeEmployees` varchar(50) DEFAULT NULL,
  `website` varchar(200) NOT NULL, -- Obligatorio
  `goals` varchar(1000) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`)
);

-- CRITICAL FACTOR
CREATE TABLE `criticalfactor` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(100) NOT NULL, -- Obligatorio
  `organization` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  CONSTRAINT fk_organization FOREIGN KEY (`organization`) REFERENCES organization(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`id`)
);

-- INDICATOR
CREATE TABLE `indicator` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `indID` SMALLINT NOT NULL, -- Obligatorio
  `name` VARCHAR(50) NOT NULL, -- Obligatorio
  `criticalFactorID` SMALLINT UNSIGNED DEFAULT NULL, -- referencia a ID del factor critico de éxito
  PRIMARY KEY (`id`),
  CONSTRAINT fk_factor FOREIGN KEY (`criticalFactorID`) REFERENCES criticalfactor(`id`) ON DELETE CASCADE ON UPDATE CASCADE
);

-- (DUDA AL CREAR PROCESO DE NEGOCIO SE SELECCIONA FC DE INDICADOR, PERO APARECE UN FC DE X ORG Y EN LA AUDITORIA SELECCIONO Y ORG)
-- al final tenemos una auditoria con un proceso de negocio que utiliza indicadores de determinado factor critico de exito de la org 
-- con ID 1, pero quiere auditar la org con ID 2

-- RELATION: CRITICAL FACTOR - ORGANIZATION
-- CREATE TABLE `criticalFactor_organization` (
--   `factor` varchar(300) NOT NULL, -- Obligatorio
--   `organization` varchar(70) NOT NULL, -- Obligatorio
--   CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicator(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
--   CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES businessProcess(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
--   PRIMARY KEY (`indicator`, `process`)
-- );

-- BUSINESS PROCESESS
CREATE TABLE `businessProcess` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(70) NOT NULL, -- Obligatorio
  `type` varchar(50) NOT NULL, -- Obligatorio
  `map` blob,
  `responsible` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  -- UNIQUE (`name`) REVISAR
);

-- RELATION: INDICATOR - BUSINESS PROCESS
CREATE TABLE `indicator_businessProcess` (
  `indicator` varchar(50) NOT NULL, -- Obligatorio
  `process` varchar(150) NOT NULL, -- Obligatorio
  CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicator(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES businessProcess(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`indicator`, `process`)
);



-- BUSINESS PROCESS
-- CREATE TABLE `businessProcess` (
--   `id` int NOT NULL DEFAULT (UUID()), -- Obligatorio
--   `name` varchar(50) NOT NULL, -- Obligatorio
--   `description` varchar(150) DEFAULT NULL,
--   `type` varchar(50) NOT NULL, -- Obligatorio
--   `map` blob,
--   `responsible` varchar(50) DEFAULT NULL, -- Obligatorio?
--   PRIMARY KEY (`id`),
--   UNIQUE (`name`)
-- );

-- -- RELATION: INDICATOR - BUSINESS PROCESS
-- CREATE TABLE `indicator_businessProcess` (
--   `indicator` varchar(50) NOT NULL, -- Obligatorio
--   `process` varchar(150) NOT NULL, -- Obligatorio
--   CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicator(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
--   CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES businessProcess(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
--   PRIMARY KEY (`indicator`, `process`)
-- );

-- CREATE ASSERTION RI_process_has_indicator
-- CHECK (NOT EXISTS (SELECT * FROM businessProcess
--                     WHERE `name` NOT IN (SELECT `process`
--                                             FROM indicator_businessProcess)));


-- AUDITORÍA
-- CREATE TABLE auditoria(
--     id INT(11) NOT NULL PRIMARY KEY DEFAULT (UUID()),
--     nombre VARCHAR(50) NOT NULL,
--     descripcion VARCHAR(150), 
--     fechainicio DATE NOT NULL,
--     fechafin DATE NOT NULL,
--     frecuencia VARCHAR(50) NOT NULL,
--     creador VARCHAR(50) NOT NULL,
--     organizacion INT(11) NOT NULL,
--     abierta BOOLEAN NOT NULL,
--     finalizada BOOLEAN NOT NULL,
--     pesos BOOLEAN NOT NULL,
--     FOREIGN KEY (organizacion) REFERENCES organizacion(id) ON DELETE CASCADE ON UPDATE CASCADE
-- );
