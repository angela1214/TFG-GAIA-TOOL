CREATE DATABASE sat;

USE sat;

-- DIMENSION
CREATE TABLE `dimension` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  UNIQUE (`name`), -- Asegura que el nombre sea único
  PRIMARY KEY (`id`) -- Clave primaria
);

-- CRITICAL FACTOR
CREATE TABLE `criticalfactor` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `dimension` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  UNIQUE(`name`),
  CONSTRAINT fk_dimension FOREIGN KEY (`dimension`) REFERENCES dimension(`name`) ON DELETE CASCADE ON UPDATE CASCADE
);

-- INDICATOR
CREATE TABLE `indicator` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `formula` varchar(150) NOT NULL,-- Obligatorio
  `objetive` varchar(70) NOT NULL,
  `unitMeasure` VARCHAR(20) NOT NULL, -- Obligatorio
  `frecuency` varchar(20) DEFAULT NULL, -- Obligatorio?
  `bestValue` float NOT NULL, -- Obligatorio
  `criticalFactor` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  UNIQUE(`name`),
  CONSTRAINT fk_factor FOREIGN KEY (`criticalFactor`) REFERENCES criticalfactor(`name`) ON DELETE CASCADE ON UPDATE CASCADE
);

-- BUSINESS PROCESS
CREATE TABLE `businessProcess` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `description` varchar(150) DEFAULT NULL,
  `type` varchar(50) NOT NULL, -- Obligatorio
  `map` blob,
  `responsible` varchar(50) DEFAULT NULL, -- Obligatorio?
  PRIMARY KEY (`id`),
  UNIQUE (`name`)
);

-- RELATION: INDICATOR - BUSINESS PROCESS
CREATE TABLE `indicator_businessProcess` (
  `indicator` varchar(50) NOT NULL, -- Obligatorio
  `process` varchar(150) NOT NULL, -- Obligatorio
  CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicator(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES businessProcess(`name`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`indicator`, `process`)
);

-- CREATE ASSERTION RI_process_has_indicator
-- CHECK (NOT EXISTS (SELECT * FROM businessProcess
--                     WHERE `name` NOT IN (SELECT `process`
--                                             FROM indicator_businessProcess)));

-- ORGANISATION
CREATE TABLE `organisation` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `description` varchar(150) DEFAULT NULL,
  `country` varchar(20) NOT NULL,
  `sector` varchar(50) NOT NULL, -- Obligatorio
  `rangeEmployees` varchar(20) DEFAULT NULL, -- Obligatorio?
  `website` varchar(70) DEFAULT NULL,
  `strObjetives` varchar(200) DEFAULT NULL, -- Obligatorio?
  `industry` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  UNIQUE(`name`)
);

-- USER
CREATE TABLE `user` (
  `id` int NOT NULL AUTO_INCREMENT, -- Obligatorio
  `username` varchar(50) NOT NULL, -- Obligatorio
  `password` varchar(200) NOT NULL, -- Obligatorio
  `name` varchar(50) NOT NULL, -- Obligatorio
  `first_second_name` varchar(50) DEFAULT NULL,
  `email` varchar(50) NOT NULL, -- Obligatorio
  `rol` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE(`username`)
);


-- AUDITORÍA
-- CREATE TABLE auditoria(
--     id INT(11) NOT NULL PRIMARY KEY AUTO_INCREMENT,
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
