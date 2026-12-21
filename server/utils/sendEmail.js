import "dotenv/config";
import nodemailer from "nodemailer";

console.log("Gmail user loaded:", Boolean(process.env.EMAIL_USER));
console.log("Gmail password loaded:", Boolean(process.env.EMAIL_PASS));

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});
// Verify Gmail connection
export const verifyEmailConnection = async () => {
  try {
    await transporter.verify();
    console.log("Gmail SMTP connected successfully");
  } catch (error) {
    console.error("Gmail SMTP connection failed:", error.message);
  }
};

// Send notification email to portfolio owner
export const sendOwnerNotification = async (contact) => {
  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_USER,
    replyTo: contact.email,
    subject: `New Portfolio Message from ${contact.name}`,
    text: `
You have received a new message through your portfolio.

Name: ${contact.name}
Email: ${contact.email}
Subject: ${contact.subject}

Message:
${contact.message}
    `,
  });
};

// Send thank-you email to visitor
export const sendThankYouEmail = async (contact) => {
  await transporter.sendMail({
    from: `"Abhishek Kumar" <${process.env.EMAIL_USER}>`,
    to: contact.email,
    subject: "Thank you for contacting me!",
    text: `
Hi ${contact.name},

Thank you for reaching out through my portfolio!

I have successfully received your message and appreciate you taking the time to contact me.

I'll review your message and get back to you as soon as possible.

Looking forward to connecting with you!

Best regards,
Abhishek Kumar
Developer
    `,
  });
};
