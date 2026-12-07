import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import mysql from 'mysql2/promise';

export interface AdmissionEnquiryInput {
  studentName: string;
  parentName: string;
  email: string;
  mobile: string;
  courseInterested: string;
  qualification: string;
  message: string;
}

export interface ContactEnquiryInput {
  fullName: string;
  email: string;
  mobile: string;
  subject: string;
  message: string;
}

export interface StoredRecordReceipt {
  referenceCode: string;
  submittedAt: string;
  storageEngine: 'mysql' | 'sqlite';
}

interface SqliteStatement {
  run: (...params: unknown[]) => unknown;
}

interface SqliteDatabase {
  exec: (sql: string) => void;
  prepare: (sql: string) => SqliteStatement;
}

const require = createRequire(import.meta.url);
let sqliteDb: SqliteDatabase | null = null;
let mysqlPool: mysql.Pool | null = null;

function generateReferenceCode(prefix: 'ADM' | 'CON'): string {
  const randomHex = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear();
  return `SRI-${prefix}-${year}-${randomHex}`;
}

function isMysqlConfigured(): boolean {
  return Boolean(
    process.env.MYSQL_HOST &&
      process.env.MYSQL_USER &&
      process.env.MYSQL_DATABASE
  );
}

async function getMysqlPool(): Promise<mysql.Pool> {
  if (!mysqlPool) {
    mysqlPool = mysql.createPool({
      host: process.env.MYSQL_HOST,
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
    });

    await mysqlPool.query(`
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
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `);

    await mysqlPool.query(`
      CREATE TABLE IF NOT EXISTS contact_enquiries (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        reference_code VARCHAR(32) NOT NULL UNIQUE,
        full_name VARCHAR(120) NOT NULL,
        email VARCHAR(160) NOT NULL,
        mobile VARCHAR(20) NOT NULL,
        subject VARCHAR(200) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB
    `);
  }
  return mysqlPool;
}

function getSqliteDb(): SqliteDatabase {
  if (!sqliteDb) {
    const dataDir = path.resolve(process.cwd(), 'data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    const dbPath = path.join(dataDir, 'sri_college.db');
    const sqliteModule = require('node:sqlite') as {
      DatabaseSync: new (filePath: string) => SqliteDatabase;
    };
    const db = new sqliteModule.DatabaseSync(dbPath);
    db.exec(`
      CREATE TABLE IF NOT EXISTS admission_enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_code TEXT NOT NULL UNIQUE,
        student_name TEXT NOT NULL,
        parent_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        course_interested TEXT NOT NULL,
        qualification TEXT NOT NULL,
        message TEXT,
        created_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS contact_enquiries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference_code TEXT NOT NULL UNIQUE,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL,
        mobile TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL
      );
    `);
    sqliteDb = db;
  }
  return sqliteDb;
}

export async function saveAdmissionEnquiry(
  input: AdmissionEnquiryInput
): Promise<StoredRecordReceipt> {
  const referenceCode = generateReferenceCode('ADM');
  const submittedAt = new Date().toISOString();

  if (isMysqlConfigured()) {
    const pool = await getMysqlPool();
    await pool.execute(
      `INSERT INTO admission_enquiries
        (reference_code, student_name, parent_name, email, mobile, course_interested, qualification, message)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        referenceCode,
        input.studentName,
        input.parentName,
        input.email,
        input.mobile,
        input.courseInterested,
        input.qualification,
        input.message,
      ]
    );
    return { referenceCode, submittedAt, storageEngine: 'mysql' };
  }

  const db = getSqliteDb();
  const stmt = db.prepare(`
    INSERT INTO admission_enquiries
      (reference_code, student_name, parent_name, email, mobile, course_interested, qualification, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    referenceCode,
    input.studentName,
    input.parentName,
    input.email,
    input.mobile,
    input.courseInterested,
    input.qualification,
    input.message,
    submittedAt
  );
  return { referenceCode, submittedAt, storageEngine: 'sqlite' };
}

export async function saveContactEnquiry(
  input: ContactEnquiryInput
): Promise<StoredRecordReceipt> {
  const referenceCode = generateReferenceCode('CON');
  const submittedAt = new Date().toISOString();

  if (isMysqlConfigured()) {
    const pool = await getMysqlPool();
    await pool.execute(
      `INSERT INTO contact_enquiries
        (reference_code, full_name, email, mobile, subject, message)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        referenceCode,
        input.fullName,
        input.email,
        input.mobile,
        input.subject,
        input.message,
      ]
    );
    return { referenceCode, submittedAt, storageEngine: 'mysql' };
  }

  const db = getSqliteDb();
  const stmt = db.prepare(`
    INSERT INTO contact_enquiries
      (reference_code, full_name, email, mobile, subject, message, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    referenceCode,
    input.fullName,
    input.email,
    input.mobile,
    input.subject,
    input.message,
    submittedAt
  );
  return { referenceCode, submittedAt, storageEngine: 'sqlite' };
}

export async function checkDatabaseHealth(): Promise<'mysql' | 'sqlite'> {
  if (isMysqlConfigured()) {
    const pool = await getMysqlPool();
    await pool.query('SELECT 1');
    return 'mysql';
  }
  getSqliteDb();
  return 'sqlite';
}
