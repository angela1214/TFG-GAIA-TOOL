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
  `country` varchar(70) NOT NULL, -- Obligatorio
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
  `name` VARCHAR(200) NOT NULL, -- Obligatorio
  `criticalFactorID` SMALLINT UNSIGNED DEFAULT NULL, -- referencia a ID del factor critico de éxito
  PRIMARY KEY (`id`),
  CONSTRAINT fk_factor FOREIGN KEY (`criticalFactorID`) REFERENCES criticalfactor(`id`) ON DELETE CASCADE ON UPDATE CASCADE
);

-- BUSINESS PROCESESS
CREATE TABLE `businessprocess` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(70) NOT NULL, -- Obligatorio
  `description` varchar(200) DEFAULT NULL, 
  `type` varchar(50) NOT NULL, -- Obligatorio
  `map` longblob,
  `responsible` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`)
);

-- RELATION: INDICATOR - BUSINESS PROCESS
CREATE TABLE `indicator_businessprocess` (
  `indicator` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  `process` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicator(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES businessprocess(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`indicator`, `process`)
);

-- AUDITORÍA
CREATE TABLE `audit` (
    `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL, -- Obligatorio
    `description` VARCHAR(200) DEFAULT NULL,
    `auditor` VARCHAR(50) NOT NULL, -- Obligatorio
    `manager` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
    `init_date` DATE NOT NULL, -- Obligatorio
    `end_date` DATE NOT NULL, -- Obligatorio
    `frequency` varchar(50) NOT NULL, -- Obligatorio
    `state` VARCHAR(50) NOT NULL,
    `organization` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
    CONSTRAINT fk_org FOREIGN KEY (`organization`) REFERENCES organization(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    PRIMARY KEY (`id`)
);

-- RELATION: BUSINESS PROCESS - AUDIT
CREATE TABLE `businessprocess_audit` (
  `process` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  `audit` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  CONSTRAINT fk_proc FOREIGN KEY (`process`) REFERENCES businessprocess(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_audit FOREIGN KEY (`audit`) REFERENCES audit(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`process`, `audit`)
);

CREATE TABLE audit_indicators (
    id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `audit_id` SMALLINT UNSIGNED NOT NULL,
    `indicator_id` SMALLINT UNSIGNED NOT NULL,
    `ideal_value` DECIMAL(10, 3) NOT NULL,
    `real_value` DECIMAL(10, 3) NOT NULL,
    CONSTRAINT fk_audit_ind FOREIGN KEY (`audit_id`) REFERENCES audit(id) ON DELETE CASCADE,
    CONSTRAINT fk_indicator_aud FOREIGN KEY (`indicator_id`) REFERENCES indicator(id),
    PRIMARY KEY (`id`, `audit_id`)
);

CREATE TABLE audit_vars (
    id SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `audit_id` SMALLINT UNSIGNED NOT NULL,
    `indicator_id` SMALLINT UNSIGNED NOT NULL,
    `ideal_value` DECIMAL(10, 2) NOT NULL,
    `real_value` DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_audit_vars FOREIGN KEY (`audit_id`) REFERENCES audit(id) ON DELETE CASCADE,
    CONSTRAINT fk_indicator_vars FOREIGN KEY (`indicator_id`) REFERENCES indicator(id),
    PRIMARY KEY (`id`, `audit_id`)
);