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

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

router.post('/contact', async (req, res) => {
  const { name, email, phone, message, inquiry_type } = req.body;
  
  try {
    await transporter.sendMail({
      from: '"RanSovie IT Agency" <no-reply@ransovie.com>',
      to: 'ransovieiatechnologybd@gmail.com',
      subject: `New Inquiry: ${inquiry_type}`,
      text: `New Contact Submission Details:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nType: ${inquiry_type}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: sans-serif; line-height: 1.6; color: #333;">
          <h2 style="color: #D4AF37;">New Contact Submission</h2>
          <p>You have received a new message from the website contact form:</p>
          <hr>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Inquiry Type:</strong> ${inquiry_type}</p>
          <hr>
          <p><strong>Message:</strong></p>
          <p style="background: #f4f4f4; padding: 15px; border-radius: 8px;">${message}</p>
        </div>`,
    });
    res.redirect('/contact?success=1');
  } catch (error) {
    console.error('Email error:', error);
    res.status(500).send('Failed to send email.');
  }
});

export const publicRouter = router;
