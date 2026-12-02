import { Router } from 'express';
import path from 'path';

const router = Router();

router.get('/', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'index.html'));
});

router.get('/services', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'services.html'));
});

router.get('/web-development', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'web-development.html'));
});

router.get('/graphic-design', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'graphic-design.html'));
});

router.get('/digital-marketing', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'digital-marketing.html'));
});

router.get('/ai-automation', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'ai-automation.html'));
});

router.get('/motion-graphics', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'motion-graphics.html'));
});

router.get('/app-development', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'app-development.html'));
});

router.get('/ui-ux-design', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'ui-ux-design.html'));
});

router.get('/api-integration', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'api-integration.html'));
});

router.get('/portfolio', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'portfolio.html'));
});

router.get('/pricing', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'pricing.html'));
});

router.get('/about', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'about.html'));
});

router.get('/contact', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'contact.html'));
});

router.get('/blog', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'blog.html'));
});

router.get('/sitemap.xml', (req, res) => {
  res.sendFile(path.join(process.cwd(), 'sitemap.xml'));
});

const defaultLegalSettings = {
  site_name: 'RanSovie IT Agency & Technology',
  footer_text: 'Strategic Design, Advanced Engineering & Targeted Global Growth.',
  phone: '+8809638661612',
  email: 'ransovieiatechnologybd@gmail.com',
  address: 'IMUM Madani Chattar, BGB Battalion-35, Pathalia, Jamalpur-2000.',
  working_hours: '9am - 10pm',
  concern_of: 'A Ar Raiyan International Group of Company',
  copyright: '© 2026 RanSovie IT Agency & Technology. All rights reserved.',
  calendly: '/contact.html?type=quote',
  facebook: '',
  linkedin: '',
  github: ''
};

router.get('/privacy', (req, res) => {
  const lang = (req.query.lang as string) === 'bn' ? 'bn' : 'en';
  res.render('public/legal', {
    lang,
    settings: defaultLegalSettings,
    title: 'Privacy Policy',
    content: '<p>RanSovie IT Agency &amp; Technology is committed to protecting your privacy, organizational records, and project confidentiality across all global jurisdictions.</p><p>Information collected through contact forms or consultation bookings is used strictly to evaluate project scope, provide technical estimates, and deliver contracted engineering services.</p>',
    currentPath: '/privacy'
  });
});

router.get('/terms', (req, res) => {
  const lang = (req.query.lang as string) === 'bn' ? 'bn' : 'en';
  res.render('public/legal', {
    lang,
    settings: defaultLegalSettings,
    title: 'Terms of Service',
    content: `<p><strong>Milestone Billing:</strong> 40% Project Kickoff, 30% UI/UX Prototype Approval, 30% Production Handover.</p>
              <p><strong>Intellectual Property:</strong> 100% source code, design tokens, and brand asset ownership transfers upon final milestone completion.</p>
              <p><strong>Post-Launch Warranty:</strong> Complimentary bug-fix warranty and technical escalation support.</p>`,
    currentPath: '/terms'
  });
});

router.get('/refund', (req, res) => {
  const lang = (req.query.lang as string) === 'bn' ? 'bn' : 'en';
  res.render('public/legal', {
    lang,
    settings: defaultLegalSettings,
    title: 'Refund Policy',
    content: '<p>Projects cancelled prior to engineering handover qualify for prorated milestone evaluation, with up to a 60% refund on unstarted scope phases in accordance with signed statement-of-work agreements.</p>',
    currentPath: '/refund'
  });
});

router.get('/cookie', (req, res) => {
  const lang = (req.query.lang as string) === 'bn' ? 'bn' : 'en';
  res.render('public/legal', {
    lang,
    settings: defaultLegalSettings,
    title: 'Cookie Policy',
    content: '<p>RanSovie uses essential functional storage solely to preserve your preferred interface language (English / Bengali), session integrity, and site performance.</p>',
    currentPath: '/cookie'
  });
});

import nodemailer from 'nodemailer';
import multer from 'multer';
import fs from 'fs';
import { runAsync } from '../db';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const inquiryUploadDir = path.join(process.cwd(), 'public', 'uploads', 'inquiries');
if (!fs.existsSync(inquiryUploadDir)) {
  fs.mkdirSync(inquiryUploadDir, { recursive: true });
}

const allowedInquiryExts = new Set(['.pdf', '.doc', '.docx', '.txt', '.png', '.jpg', '.jpeg', '.webp', '.zip', '.ai', '.svg']);
const inquiryUpload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => cb(null, inquiryUploadDir),
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase();
      const safeExt = allowedInquiryExts.has(ext) ? ext : '.bin';
      const uniq = Date.now() + '-' + Math.round(Math.random() * 1e9);
      cb(null, `brief-${uniq}${safeExt}`);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!allowedInquiryExts.has(ext)) {
      return cb(new Error('Unsupported file format. Allowed: PDF, DOC, DOCX, PNG, JPG, WEBP, ZIP, AI, SVG, TXT.'));
    }
    cb(null, true);
  }
});

router.post('/api/service-inquiry', (req, res) => {
  inquiryUpload.single('document')(req, res, async (uploadErr: any) => {
    if (uploadErr) {
      return res.status(400).json({ ok: false, error: uploadErr.message || 'File upload failed.' });
    }

    const name = String(req.body?.name || '').trim().slice(0, 120);
    const country = String(req.body?.country || '').trim().slice(0, 80);
    const dialCode = String(req.body?.dialCode || '').trim().slice(0, 16);
    const rawPhone = String(req.body?.phone || '').trim().slice(0, 40);
    const email = String(req.body?.email || '').trim().slice(0, 160);
    const description = String(req.body?.description || '').trim().slice(0, 4000);
    const service = String(req.body?.service || 'General Service').trim().slice(0, 120);

    if (!name || !country || !rawPhone || !email || !description) {
      return res.status(400).json({ ok: false, error: 'Please complete your name, country, phone number, email, and project description.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid Gmail or email address.' });
    }

    const formattedPhone = dialCode && !rawPhone.startsWith('+') ? `${dialCode} ${rawPhone}` : rawPhone;
    const fileObj = (req as any).file;
    const attachmentPath = fileObj ? `/uploads/inquiries/${fileObj.filename}` : '';
    const attachmentName = fileObj ? String(fileObj.originalname || fileObj.filename).slice(0, 180) : '';

    try {
      const result = await runAsync(
        `INSERT INTO inbox_messages (type, name, email, phone, country, service, budget, message, attachment_path, attachment_name, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
        ['service_brief', name, email, formattedPhone, country, service, '', description, attachmentPath, attachmentName]
      );
      const id = result?.id || Date.now();
      const refCode = `RS-${String(id).padStart(4, '0')}`;

      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        transporter.sendMail({
          from: '"RanSovie IT Agency" <no-reply@ransovie.com>',
          to: 'ransovieiatechnologybd@gmail.com',
          subject: `[${refCode}] New ${service} Brief — ${name}`,
          text: `Ref: ${refCode}\nService: ${service}\nName: ${name}\nCountry: ${country}\nPhone: ${formattedPhone}\nEmail: ${email}\nDocument: ${attachmentName || 'None'}\n\nDescription:\n${description}`
        }).catch((err) => console.warn('Non-blocking SMTP dispatch skipped:', err?.message || err));
      }

      return res.json({
        ok: true,
        id,
        refCode,
        attachmentUrl: attachmentPath || null,
        attachmentName: attachmentName || null
      });
    } catch (err) {
      console.error('Database save error in /api/service-inquiry:', err);
      return res.status(500).json({ ok: false, error: 'Could not save inquiry to server database.' });
    }
  });
});

router.post('/contact', async (req, res) => {
  const { name, email, phone, message, inquiry_type } = req.body;
  
  try {
    await runAsync(
      `INSERT INTO inbox_messages (type, name, email, phone, service, message, status) VALUES (?, ?, ?, ?, ?, ?, 'new')`,
      ['contact_form', name || '', email || '', phone || '', inquiry_type || 'General', message || '']
    );
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      await transporter.sendMail({
        from: '"RanSovie IT Agency" <no-reply@ransovie.com>',
        to: 'ransovieiatechnologybd@gmail.com',
        subject: `New Inquiry: ${inquiry_type}`,
        text: `New Contact Submission Details:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nType: ${inquiry_type}\n\nMessage:\n${message}`,
      }).catch((err) => console.warn('SMTP error:', err?.message));
    }
    res.redirect('/contact?success=1');
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).send('Failed to submit contact form.');
  }
});

export const publicRouter = router;
