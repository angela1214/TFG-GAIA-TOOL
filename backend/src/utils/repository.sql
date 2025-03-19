DROP DATABASE ind;

CREATE DATABASE ind;

USE ind;

-- INDICATOR
CREATE TABLE `indicator` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(200) NOT NULL, -- Obligatorio
  `dimension` varchar(100) NOT NULL, -- Obligatorio
  `formula` varchar(300) NOT NULL, -- Obligatorio
  `goal` varchar(50) NOT NULL, -- Obligatorio
  `measure` varchar(80) NOT NULL, -- Obligatorio
  `frequency` varchar(50) NOT NULL, -- Obligatorio
  `level` varchar(100) DEFAULT NULL, -- Opcional (NO NECESARIO)
  PRIMARY KEY (`id`),
  UNIQUE(`name`)
);
