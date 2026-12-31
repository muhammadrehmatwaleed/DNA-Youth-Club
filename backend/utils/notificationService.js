const nodemailer = require('nodemailer');
const https = require('https');

const normalizePhoneNumber = (value) => (value || '').replace(/\D/g, '');

const buildTransporter = () => {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env;

  const hasPlaceholderCredentials =
    !EMAIL_USER ||
    !EMAIL_PASS ||
    EMAIL_USER === 'your_email@gmail.com' ||
    EMAIL_PASS === 'your_app_password';

  if (!EMAIL_HOST || !EMAIL_PORT || hasPlaceholderCredentials) {
    return null;
  }

  return nodemailer.createTransport({
    host: EMAIL_HOST,
    port: Number(EMAIL_PORT),
    secure: Number(EMAIL_PORT) === 465,
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  });
};

const buildWhatsAppMessage = (member) => {
  const teamWhatsappNumber = process.env.WHATSAPP_NUMBER || '';

  return [
    'New DNA Youth Club registration received',
    `Name: ${member.name}`,
    `Age: ${member.age}`,
    `Email: ${member.email}`,
    `Member WhatsApp: ${member.whatsapp}`,
    `Province: ${member.province}`,
    `City: ${member.city}`,
    `Education: ${member.educationLevel}`,
    `Institution: ${member.institution}`,
    `Passions: ${(member.passions || []).join(', ')}`,
    `Team WhatsApp: ${teamWhatsappNumber || 'Not configured'}`
  ].join('\n');
};

const sendWhatsAppNotification = (member) => new Promise((resolve, reject) => {
  const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const recipientNumber = normalizePhoneNumber(process.env.WHATSAPP_NUMBER);

  if (!accessToken || !phoneNumberId || !recipientNumber) {
    resolve({ sent: false, reason: 'WhatsApp credentials missing' });
    return;
  }

  const payload = JSON.stringify({
    messaging_product: 'whatsapp',
    to: recipientNumber,
    type: 'text',
    text: {
      preview_url: false,
      body: buildWhatsAppMessage(member)
    }
  });

  const request = https.request({
    hostname: 'graph.facebook.com',
    path: `/v20.0/${phoneNumberId}/messages`,
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(payload)
    }
  }, (response) => {
    let responseBody = '';

    response.on('data', (chunk) => {
      responseBody += chunk;
    });

    response.on('end', () => {
      if (response.statusCode >= 200 && response.statusCode < 300) {
        resolve({ sent: true, response: responseBody });
        return;
      }

      reject(new Error(`WhatsApp API responded with ${response.statusCode}: ${responseBody}`));
    });
  });

  request.on('error', reject);
  request.write(payload);
  request.end();
});

const formatMessage = (member) => {
  const whatsappNumber = (member.whatsapp || '').replace(/\D/g, '');
  const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}` : 'Not provided';
  const teamWhatsappNumber = process.env.WHATSAPP_NUMBER || '';
  const teamWhatsappLink = teamWhatsappNumber ? `https://wa.me/${teamWhatsappNumber.replace(/\D/g, '')}` : 'Not configured';

  return `
    <h2>New DNA Youth Club Registration</h2>
    <p>A new member has submitted the join form.</p>
    <ul>
      <li><strong>Name:</strong> ${member.name}</li>
      <li><strong>Age:</strong> ${member.age}</li>
      <li><strong>Email:</strong> ${member.email}</li>
      <li><strong>WhatsApp:</strong> ${member.whatsapp}</li>
      <li><strong>WhatsApp Link:</strong> <a href="${whatsappLink}">${whatsappLink}</a></li>
      <li><strong>Province:</strong> ${member.province}</li>
      <li><strong>City:</strong> ${member.city}</li>
      <li><strong>Education:</strong> ${member.educationLevel}</li>
      <li><strong>Institution:</strong> ${member.institution}</li>
      <li><strong>Passions:</strong> ${(member.passions || []).join(', ')}</li>
      <li><strong>Team WhatsApp:</strong> ${teamWhatsappNumber || 'Not configured'}</li>
      <li><strong>Team WhatsApp Link:</strong> <a href="${teamWhatsappLink}">${teamWhatsappLink}</a></li>
    </ul>
  `;
};

const formatMemberConfirmationMessage = (member) => {
  const socialMedia = member.socialMedia || {};
  const whatsappNumber = (member.whatsapp || '').replace(/\D/g, '');
  const whatsappLink = whatsappNumber ? `https://wa.me/${whatsappNumber}` : 'Not provided';

  return `
    <p>Hi ${member.name},</p>
    <p>Thanks for joining DNA Youth Club. Here is a copy of the information you submitted:</p>
    <ul>
      <li><strong>Full Name:</strong> ${member.name}</li>
      <li><strong>Age:</strong> ${member.age}</li>
      <li><strong>Province:</strong> ${member.province}</li>
      <li><strong>City:</strong> ${member.city}</li>
      <li><strong>Education Level:</strong> ${member.educationLevel}</li>
      <li><strong>Institution:</strong> ${member.institution}</li>
      <li><strong>WhatsApp:</strong> ${member.whatsapp}</li>
      <li><strong>WhatsApp Link:</strong> <a href="${whatsappLink}">${whatsappLink}</a></li>
      <li><strong>Email:</strong> ${member.email}</li>
      <li><strong>Passions:</strong> ${(member.passions || []).join(', ')}</li>
      <li><strong>Ready To Work:</strong> ${member.readyToWork ? 'Yes' : 'No'}</li>
      <li><strong>Facebook:</strong> ${socialMedia.facebook || 'Not provided'}</li>
      <li><strong>YouTube:</strong> ${socialMedia.youtube || 'Not provided'}</li>
      <li><strong>Instagram:</strong> ${socialMedia.instagram || 'Not provided'}</li>
      <li><strong>TikTok:</strong> ${socialMedia.tiktok || 'Not provided'}</li>
    </ul>
    <p>Our team will review your registration and contact you soon.</p>
  `;
};

const sendMemberRegistrationNotifications = async (member) => {
  const transporter = buildTransporter();
  const notificationResults = [];

  if (!transporter) {
    console.log('ℹ️ Email notifications are not configured. Set EMAIL_USER and EMAIL_PASS to a real Gmail account with an App Password.');
  } else {
    const adminEmail = process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER;

    if (adminEmail) {
      const adminInfo = await transporter.sendMail({
        from: `DNA Youth Club <${process.env.EMAIL_USER}>`,
        to: adminEmail,
        subject: `New member registration: ${member.name}`,
        html: formatMessage(member)
      });
      console.log('✅ Admin notification email sent:', adminInfo.messageId);
      notificationResults.push('admin-email');
    }

    if (member.email) {
      const memberInfo = await transporter.sendMail({
        from: `DNA Youth Club <${process.env.EMAIL_USER}>`,
        to: member.email,
        subject: 'Your DNA Youth Club registration is received',
        html: formatMemberConfirmationMessage(member)
      });
      console.log('✅ Member confirmation email sent:', memberInfo.messageId);
      notificationResults.push('member-email');
    }
  }

  if (notificationResults.length === 0 && !transporter) {
    return { sent: false, reason: 'Email credentials missing or placeholder values' };
  }

  try {
    const whatsAppResult = await sendWhatsAppNotification(member);
    if (whatsAppResult.sent) {
      notificationResults.push('team-whatsapp');
    }
  } catch (error) {
    console.error('⚠️ WhatsApp notification error:', error.message);
  }

  return { sent: notificationResults.length > 0, messages: notificationResults };
};

module.exports = {
  sendMemberRegistrationNotifications
};