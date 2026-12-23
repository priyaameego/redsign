import { Resend } from 'resend';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const {
      fullName,
      workEmail,
      phoneNumber,
      companyName,
      serviceInterest,
      timeline,
      message
    } = req.body || {};

    if (!fullName || !workEmail || !message) {
      return res.status(400).json({ error: 'Full name, work email, and message are required.' });
    }

    const referenceId = 'ZT-REQ-' + Math.floor(100000 + Math.random() * 900000);
    const recipientEmail = process.env.RECIPIENT_EMAIL || 'info.zisantech@gmail.com';
    const fromEmail = process.env.FROM_EMAIL || process.env.EMAIL_FROM || 'ZisanTech Inquiry <onboarding@resend.dev>';

    if (!process.env.RESEND_API_KEY) {
      return res.status(500).json({ error: 'Email service is not configured on the server.' });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [recipientEmail],
      replyTo: workEmail,
      subject: `[${referenceId}] New Enterprise Inquiry: ${serviceInterest || 'General Consultation'}`,
      text: [
        `Reference ID: ${referenceId}`,
        `Name: ${fullName}`,
        `Email: ${workEmail}`,
        `Phone: ${phoneNumber || 'N/A'}`,
        `Company: ${companyName || 'N/A'}`,
        `Subject / Service: ${serviceInterest || 'N/A'}`,
        `Timeline: ${timeline || 'N/A'}`,
        `\nMessage:\n${message}`
      ].join('\n')
    });

    if (error) {
      return res.status(502).json({ error: 'Failed to dispatch email notification.' });
    }

    return res.status(200).json({
      success: true,
      referenceId,
      emailDispatched: true,
      messageId: data?.id
    });
  } catch {
    return res.status(500).json({ error: 'Internal server error while sending email.' });
  }
}
