-- MySQL Schema for SRI College of Pharmacy and Polytechnic
-- Run this script on MySQL 8.0+ when deploying with a MySQL server.

CREATE DATABASE IF NOT EXISTS sri_college_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE sri_college_db;

CREATE TABLE IF NOT EXISTS admission_enquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  student_name VARCHAR(120) NOT NULL,
  parent_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  course_interested VARCHAR(160) NOT NULL,
  qualification VARCHAR(160) NOT NULL,
  message TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_admission_created_at (created_at),
  INDEX idx_admission_course (course_interested)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contact_enquiries (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  reference_code VARCHAR(32) NOT NULL UNIQUE,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL,
  mobile VARCHAR(20) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contact_created_at (created_at)
) ENGINE=InnoDB;
