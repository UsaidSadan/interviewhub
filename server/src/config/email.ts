import nodemailer from "nodemailer";
import { env } from "./env";

/**
 * Create a reusable Nodemailer transporter.
 * Uses SMTP credentials from environment.
 */
export const createEmailTransporter = (): nodemailer.Transporter => {
  const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_PORT === 465,
    auth: {
      user: env.SMTP_USER,
      pass: env.SMTP_PASS,
    },
  });

  return transporter;
};

export const emailTransporter = createEmailTransporter();
