CREATE SCHEMA IF NOT EXISTS app_db;

USE app_db;

-- USER
CREATE TABLE `users` (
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
CREATE TABLE `organizations` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(70) NOT NULL, -- Obligatorio
  `description` varchar(200) DEFAULT NULL,
  `country` varchar(70) NOT NULL, -- Obligatorio
  `sector` varchar(50) NOT NULL, -- Obligatorio
  `rangeEmployees` varchar(50) DEFAULT NULL,
  `website` varchar(200) NOT NULL, -- Obligatorio
  `goals` varchar(1000) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`),
  UNIQUE(`name`)
);

-- FACTOR
CREATE TABLE `factors` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT, -- Obligatorio
  `name` varchar(100) NOT NULL, -- Obligatorio
  `organizationId` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
  CONSTRAINT fk_organization FOREIGN KEY (`organizationId`) REFERENCES organizations(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`id`)
);

-- INDICATOR
CREATE TABLE `indicators` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(200) NOT NULL, -- Obligatorio
  `dimension` varchar(100) NOT NULL, -- Obligatorio
  `formula` varchar(300) NOT NULL, -- Obligatorio
  `goal` varchar(50) NOT NULL, -- Obligatorio
  `measure` varchar(80) NOT NULL, -- Obligatorio
  `frequency` varchar(50) NOT NULL, -- Obligatorio
  `level` varchar(100) DEFAULT NULL, -- Opcional
  PRIMARY KEY (`id`),
  UNIQUE(`name`)
);

-- BUSINESS Processes
CREATE TABLE `processes` (
  `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` varchar(70) NOT NULL, -- Obligatorio
  `description` varchar(200) DEFAULT NULL, 
  `type` varchar(50) NOT NULL, -- Obligatorio
  `map` longblob DEFAULT NULL, -- Opcional
  `responsible` varchar(50) NOT NULL, -- Obligatorio
  PRIMARY KEY (`id`)
);

-- RELATION: PROCESS - INDICATOR - FACTOR
CREATE TABLE `process_indicator_factor` ( 
  `factor` SMALLINT UNSIGNED NOT NULL,
  `indicator` SMALLINT UNSIGNED NOT NULL,
  `process` SMALLINT UNSIGNED NOT NULL,
  CONSTRAINT fk_factor FOREIGN KEY (`factor`) REFERENCES factors(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_indicator FOREIGN KEY (`indicator`) REFERENCES indicators(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_process FOREIGN KEY (`process`) REFERENCES processes(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  PRIMARY KEY (`process`, `indicator`, `factor`)
);

-- AUDITS
CREATE TABLE `audits` (
    `id` SMALLINT UNSIGNED NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(100) NOT NULL, -- Obligatorio
    `description` VARCHAR(200) DEFAULT NULL,
    `auditor` VARCHAR(50) NOT NULL, -- Obligatorio
    `manager` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
    `init_date` DATE NOT NULL, -- Obligatorio
    `end_date` DATE NOT NULL, -- Obligatorio
    `frequency` varchar(50) NOT NULL, -- Obligatorio
    `state` VARCHAR(50) NOT NULL, -- Obligatorio
    `organizationId` SMALLINT UNSIGNED NOT NULL, -- Obligatorio
    `coefficient` DECIMAL(10,2) DEFAULT NULL,
    CONSTRAINT fk_organizationId FOREIGN KEY (`organizationId`) REFERENCES organizations(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    PRIMARY KEY (`id`)
);


-- RELATION: AUDIT - PROCESS
CREATE TABLE `audit_process` (
    `audit_id` SMALLINT UNSIGNED NOT NULL,
    `process_id` SMALLINT UNSIGNED NOT NULL,
    `index` DECIMAL(10,2) DEFAULT NULL,
    CONSTRAINT fk_auditprocess_audit FOREIGN KEY (`audit_id`) REFERENCES audits(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_auditprocess_process FOREIGN KEY (`process_id`) REFERENCES processes(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    PRIMARY KEY (`audit_id`, `process_id`)
);

CREATE TABLE `audit_process_indicator` (
  `audit_id` SMALLINT UNSIGNED NOT NULL,
  `process_id` SMALLINT UNSIGNED NOT NULL,
  `indicator_id` SMALLINT UNSIGNED NOT NULL,
  `real_value` DECIMAL(10,2) DEFAULT NULL,
  `ideal_value` DECIMAL(10,2) DEFAULT NULL,
  `normalized_value` DECIMAL(10,2) DEFAULT NULL,
  `weight` DECIMAL(10,2) DEFAULT NULL,
  CONSTRAINT fk_auditprocessindicator_audit FOREIGN KEY (`audit_id`) REFERENCES audits(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_auditprocessindicator_process FOREIGN KEY (`process_id`) REFERENCES processes(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_auditprocessindicator_indicator FOREIGN KEY (`indicator_id`) REFERENCES indicators(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
);

CREATE TABLE `audit_process_matrix` (
  `audit_id` SMALLINT UNSIGNED NOT NULL,
  `process_id` SMALLINT UNSIGNED NOT NULL,
  `indicator1_id` SMALLINT UNSIGNED NOT NULL,
  `indicator2_id` SMALLINT UNSIGNED NOT NULL,
  `element` DECIMAL(10,3) NOT NULL,
  CONSTRAINT fk_auditprocessmatrix_audit FOREIGN KEY (`audit_id`) REFERENCES audits(`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_auditprocessmatrix_process FOREIGN KEY (`process_id`) REFERENCES processes(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_auditprocessmatrix_indicator1 FOREIGN KEY (`indicator1_id`) REFERENCES indicators(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_auditprocessmatrix_indicator2 FOREIGN KEY (`indicator2_id`) REFERENCES indicators(`id`) ON DELETE RESTRICT ON UPDATE CASCADE
);