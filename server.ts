import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  checkDatabaseHealth,
  saveAdmissionEnquiry,
  saveContactEnquiry,
} from './server/db.ts';

const PORT = 3000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_REGEX = /^(?:\+?91)?[6-9]\d{9}$/;

function normalizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function normalizePhone(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\s\-()]/g, '').trim();
}

function isValidIndianOrIntlMobile(raw: string): boolean {
  const cleaned = normalizePhone(raw);
  if (PHONE_DIGITS_REGEX.test(cleaned)) return true;
  return /^\+?\d{10,14}$/.test(cleaned);
}

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.get('/api/health', async (_req: Request, res: Response) => {
    try {
      const engine = await checkDatabaseHealth();
      res.status(200).json({ ok: true, database: engine });
    } catch {
      res.status(503).json({ ok: false, error: 'Database unavailable' });
    }
  });

  app.post('/api/enquiries/admission', async (req: Request, res: Response) => {
    try {
      const studentName = normalizeText(req.body?.studentName, 120);
      const parentName = normalizeText(req.body?.parentName, 120);
      const email = normalizeText(req.body?.email, 160).toLowerCase();
      const mobile = normalizePhone(req.body?.mobile);
      const courseInterested = normalizeText(req.body?.courseInterested, 160);
      const qualification = normalizeText(req.body?.qualification, 160);
      const message = normalizeText(req.body?.message, 1500);

      const errors: Record<string, string> = {};
      if (studentName.length < 2) {
        errors.studentName = 'Please enter the student full name.';
      }
      if (parentName.length < 2) {
        errors.parentName = 'Please enter the parent or guardian name.';
      }
      if (!EMAIL_REGEX.test(email)) {
        errors.email = 'Please enter a valid email address.';
      }
      if (!isValidIndianOrIntlMobile(mobile)) {
        errors.mobile = 'Please enter a valid 10-digit mobile number.';
      }
      if (!courseInterested) {
        errors.courseInterested = 'Please select a course of interest.';
      }
      if (qualification.length < 2) {
        errors.qualification = 'Please specify the educational qualification.';
      }

      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          ok: false,
          error: 'Please correct the highlighted fields and try again.',
          fieldErrors: errors,
        });
        return;
      }

      const receipt = await saveAdmissionEnquiry({
        studentName,
        parentName,
        email,
        mobile,
        courseInterested,
        qualification,
        message,
      });

      res.status(201).json({
        ok: true,
        message: 'Your admission enquiry has been recorded successfully.',
        referenceCode: receipt.referenceCode,
        submittedAt: receipt.submittedAt,
      });
    } catch (err) {
      console.error('Admission enquiry submission error:', err);
      res.status(500).json({
        ok: false,
        error:
          'Unable to save your enquiry right now. Please call +91 99 623 623 99 or email sricollegeofpharmacy@gmail.com.',
      });
    }
  });

  app.post('/api/enquiries/contact', async (req: Request, res: Response) => {
    try {
      const fullName = normalizeText(req.body?.fullName, 120);
      const email = normalizeText(req.body?.email, 160).toLowerCase();
      const mobile = normalizePhone(req.body?.mobile);
      const subject = normalizeText(req.body?.subject, 200);
      const message = normalizeText(req.body?.message, 2000);

      const errors: Record<string, string> = {};
      if (fullName.length < 2) {
        errors.fullName = 'Please enter your full name.';
      }
      if (!EMAIL_REGEX.test(email)) {
        errors.email = 'Please enter a valid email address.';
      }
      if (!isValidIndianOrIntlMobile(mobile)) {
        errors.mobile = 'Please enter a valid 10-digit mobile number.';
      }
      if (subject.length < 3) {
        errors.subject = 'Please enter a subject for your message.';
      }
      if (message.length < 5) {
        errors.message = 'Please enter your message (at least 5 characters).';
      }

      if (Object.keys(errors).length > 0) {
        res.status(400).json({
          ok: false,
          error: 'Please review the highlighted fields before submitting.',
          fieldErrors: errors,
        });
        return;
      }

      const receipt = await saveContactEnquiry({
        fullName,
        email,
        mobile,
        subject,
        message,
      });

      res.status(201).json({
        ok: true,
        message: 'Thank you for contacting SRI College of Pharmacy and Polytechnic.',
        referenceCode: receipt.referenceCode,
        submittedAt: receipt.submittedAt,
      });
    } catch (err) {
      console.error('Contact enquiry submission error:', err);
      res.status(500).json({
        ok: false,
        error:
          'We could not record your message at this moment. Please reach us at +91 99 623 623 99.',
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SRI College of Pharmacy and Polytechnic server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
