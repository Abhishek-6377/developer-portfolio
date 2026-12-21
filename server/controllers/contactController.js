
import Contact from "../models/Contact.js";

import {
  sendOwnerNotification,
  sendThankYouEmail,
} from "../utils/sendEmail.js";

export const submitContact = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "Please fill in all fields.",
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Save contact message to MongoDB
    const newContact = await Contact.create({
      name,
      email,
      subject,
      message,
    });

    // Send both emails
    const emailResults = await Promise.allSettled([
      sendOwnerNotification(newContact),
      sendThankYouEmail(newContact),
    ]);

    const failedEmails = emailResults.filter(
      (result) => result.status === "rejected"
    );

    if (failedEmails.length > 0) {
      console.error("One or more emails failed:", failedEmails);
    }

    return res.status(201).json({
      success: true,
      message:
        failedEmails.length === 0
          ? "Message sent successfully! Thank you for contacting me."
          : "Your message was saved, but an email could not be sent. Please try again later.",
      emailsSent: failedEmails.length === 0,
    });
  } catch (error) {
    console.error("Contact submission error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
};
