const nodemailer = require('nodemailer');
const axios = require('axios');
const Notification = require('../models/Notification');

const createTransporter = () => {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true',
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
};

const logNotification = (payload) =>
  Notification.create(payload).catch((err) => {
    console.error('Notification log error:', err.message);
  });

const sendEmailAlert = async ({ to, subject, html, text, relatedLead = null }) => {
  const transporter = createTransporter();
  if (!transporter || !to) {
    await logNotification({
      channel: 'email',
      recipient: to || 'unconfigured',
      subject,
      message: text,
      status: 'skipped',
      relatedLead,
      errorMessage: 'SMTP not configured or recipient missing',
    });
    return { status: 'skipped' };
  }

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || `"GROWUP DIGITAL" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html,
    });
    await logNotification({
      channel: 'email',
      recipient: to,
      subject,
      message: text,
      status: 'sent',
      relatedLead,
      providerResponse: { messageId: info.messageId },
    });
    return { status: 'sent', messageId: info.messageId };
  } catch (err) {
    await logNotification({
      channel: 'email',
      recipient: to,
      subject,
      message: text,
      status: 'failed',
      relatedLead,
      errorMessage: err.message,
    });
    return { status: 'failed', error: err.message };
  }
};

const sendWhatsAppAlert = async ({ to, message, relatedLead = null }) => {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipient = (to || process.env.AGENCY_WHATSAPP_NUMBER || '919325992755').replace(/\D/g, '');

  if (!token || !phoneNumberId) {
    await logNotification({
      channel: 'whatsapp',
      recipient,
      message,
      status: 'skipped',
      relatedLead,
      errorMessage: 'WhatsApp Cloud API credentials not configured',
    });
    return { status: 'skipped' };
  }

  try {
    const url = `https://graph.facebook.com/v20.0/${phoneNumberId}/messages`;
    const { data } = await axios.post(
      url,
      {
        messaging_product: 'whatsapp',
        to: recipient,
        type: 'text',
        text: { body: message },
      },
      { headers: { Authorization: `Bearer ${token}` }, timeout: 8000 }
    );
    await logNotification({
      channel: 'whatsapp',
      recipient,
      message,
      status: 'sent',
      relatedLead,
      providerResponse: data,
    });
    return { status: 'sent', data };
  } catch (err) {
    await logNotification({
      channel: 'whatsapp',
      recipient,
      message,
      status: 'failed',
      relatedLead,
      errorMessage: err.response?.data?.error?.message || err.message,
    });
    return { status: 'failed', error: err.message };
  }
};

const notifyNewLead = async (lead) => {
  const summary = [
    `New ${lead.inquiryType.replace('_', ' ')} lead from ${lead.fullName}`,
    lead.businessName ? `Business: ${lead.businessName}` : null,
    `Phone: ${lead.mobileNumber}`,
    lead.requiredService ? `Service: ${lead.requiredService}` : null,
    lead.email ? `Email: ${lead.email}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  await Promise.all([
    sendEmailAlert({
      to: process.env.ADMIN_ALERT_EMAIL || 'admin@growupdigitalagency.com',
      subject: `[GROWUP DIGITAL] New Lead: ${lead.fullName}`,
      text: summary,
      html: `<pre>${summary}</pre>`,
      relatedLead: lead._id,
    }),
    sendWhatsAppAlert({
      to: process.env.AGENCY_WHATSAPP_NUMBER || '919325992755',
      message: summary,
      relatedLead: lead._id,
    }),
  ]);
};

module.exports = { sendEmailAlert, sendWhatsAppAlert, notifyNewLead };
