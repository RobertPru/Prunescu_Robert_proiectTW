-- Schema ELearn Tracker, Etapa 10
-- Rulează automat la prima pornire a containerului de MariaDB
-- (montat în /docker-entrypoint-initdb.d prin docker-compose.yml)

-- Fără această linie, diacriticele se pot salva greșit
SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS elearn
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE elearn;

DROP TABLE IF EXISTS teme;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE teme (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  materie VARCHAR(50) NOT NULL DEFAULT 'General',
  predat BOOLEAN NOT NULL DEFAULT FALSE,
  dificultate ENUM('scazuta', 'medie', 'ridicata') NOT NULL DEFAULT 'medie',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_teme_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_teme_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_teme_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES ('Laborator'), ('Proiect'), ('Curs');

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@elearn.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@elearn.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

-- Teme diferite pentru fiecare utilizator, ca separarea datelor să se vadă
INSERT INTO teme (user_id, categorie_id, titlu, materie, predat, dificultate) VALUES
  (1, 2, 'Stage 1 Mockup', 'WebTech', FALSE, 'medie'),
  (1, 1, 'SQL Queries lab', 'Databases', TRUE, 'ridicata'),
  (1, 3, 'Math Homework 3', 'Math', FALSE, 'scazuta'),
  (2, 1, 'Laborator Fizică 2', 'Fizică', FALSE, 'ridicata'),
  (2, NULL, 'Temă fără categorie', 'WebTech', FALSE, 'medie');
