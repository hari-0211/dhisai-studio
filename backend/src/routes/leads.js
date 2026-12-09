import express from 'express';
import { createClient } from '@supabase/supabase-js';
import nodemailer from 'nodemailer';

const router = express.Router();
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY ||
  process.env.SUPABASE_ANON_KEY;
let supabase;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}
const projectTypes = new Set(['web', 'mobile', 'ai', 'other']);
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const gmailAddress = process.env.GMAIL_ADDRESS;
const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
const mailTransport = gmailAddress && gmailAppPassword
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailAddress,
        pass: gmailAppPassword,
      },
    })
  : null;
const notificationRecipient = process.env.NOTIFICATION_EMAIL || 'hariharanav7@gmail.com';

router.post('/', async (request, response, next) => {
  if (!supabase) {
    return response.status(503).json({
      error: 'Backend database is not configured',
    });
  }

  const name = typeof request.body?.name === 'string'
    ? request.body.name.trim()
    : '';
  const email = typeof request.body?.email === 'string'
    ? request.body.email.trim().toLowerCase()
    : '';
  const company = typeof request.body?.company === 'string'
    ? request.body.company.trim() || null
    : null;
  const projectType = typeof request.body?.project_type === 'string'
    ? request.body.project_type
    : 'web';
  const message = typeof request.body?.message === 'string'
    ? request.body.message.trim()
    : '';

  if (!name || !email || !message) {
    return response.status(400).json({
      error: 'Name, email, and message are required',
    });
  }

  if (
    name.length > 100 ||
    email.length > 254 ||
    (company && company.length > 200) ||
    message.length > 4000
  ) {
    return response.status(400).json({ error: 'One or more fields are too long' });
  }

  if (!emailPattern.test(email)) {
    return response.status(400).json({ error: 'Please enter a valid email address' });
  }

  if (!projectTypes.has(projectType)) {
    return response.status(400).json({ error: 'Invalid project type' });
  }

  try {
    const { error } = await supabase.from('leads').insert({
      name,
      email,
      company,
      project_type: projectType,
      message,
    });

    if (error) {
      throw error;
    }

    if (mailTransport) {
      await mailTransport.sendMail({
        from: `"Dhisai Website" <${gmailAddress}>`,
        to: notificationRecipient,
        replyTo: email,
        subject: `New Dhisai lead: ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Company: ${company || 'Not provided'}`,
          `Project type: ${projectType}`,
          '',
          'Message:',
          message,
        ].join('\n'),
      });
    }

    return response.status(201).json({ message: 'Lead submitted successfully' });
  } catch (error) {
    next(error);
  }
});

export default router;
