import { emailTransporter } from "../config/email";
import { env } from "../config/env";
import { logger } from "../utils/logger";

/**
 * Email service — all outbound emails go through here.
 * Uses HTML templates for professional-looking emails.
 */
export class EmailService {
  private from = `"InterviewHub" <${env.SMTP_USER}>`;

  /**
   * Send a verification email with a token link.
   */
  async sendVerificationEmail(
    to: string,
    name: string,
    token: string
  ): Promise<void> {
    const verificationUrl = `${env.CLIENT_URL}/verify-email?token=${token}`;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin:0;padding:0;background-color:#0a0a0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
          <div style="max-width:560px;margin:40px auto;background:#16161f;border-radius:16px;border:1px solid rgba(255,255,255,0.06);overflow:hidden;">
            <!-- Header -->
            <div style="padding:32px 32px 0;text-align:center;">
              <div style="display:inline-block;background:#6366f1;border-radius:10px;padding:8px 12px;margin-bottom:20px;">
                <span style="color:#fff;font-size:16px;font-weight:700;">✦ InterviewHub</span>
              </div>
            </div>

            <!-- Body -->
            <div style="padding:24px 32px 32px;">
              <h1 style="color:#f0f0f5;font-size:22px;font-weight:700;margin:0 0 8px;">Verify your email</h1>
              <p style="color:#8b8b9e;font-size:15px;line-height:1.6;margin:0 0 24px;">
                Hey ${name}, welcome to InterviewHub! Click the button below to verify your email address and start your interview prep journey.
              </p>

              <a href="${verificationUrl}" 
                 style="display:inline-block;background:#6366f1;color:#fff;text-decoration:none;padding:12px 28px;border-radius:10px;font-size:14px;font-weight:600;margin-bottom:24px;">
                Verify Email Address
              </a>

              <p style="color:#5a5a6e;font-size:13px;line-height:1.6;margin:24px 0 0;">
                If you didn't create an account, you can safely ignore this email. This link expires in 24 hours.
              </p>

              <div style="border-top:1px solid rgba(255,255,255,0.06);margin-top:24px;padding-top:16px;">
                <p style="color:#3a3a4e;font-size:12px;margin:0;">
                  Can't click the button? Copy this URL:<br>
                  <span style="color:#6366f1;word-break:break-all;">${verificationUrl}</span>
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    try {
      await emailTransporter.sendMail({
        from: this.from,
        to,
        subject: "Verify your InterviewHub account",
        html,
      });
      logger.info("Verification email sent", { to });
    } catch (error) {
      logger.error("Failed to send verification email", error, { to });
      // Don't throw — email failure shouldn't block signup
    }
  }

  /**
   * Send a password reset email with a token link.
   */
  async sendPasswordResetEmail(
    to: string,
    name: string,
    token: string
  ): Promise<void> {
    const resetUrl = `${env.CLIENT_URL}/reset-password?token=${token}`;

    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin:0;padding:0;background-color:#0a0a0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
          <div style="max-width:560px;margin:40px auto;background:#16161f;border-radius:16px;border:1px solid rgba(255,255,255,0.06);overflow:hidden;">
            <!-- Header -->
            <div style="padding:32px 32px 0;text-align:center;">
              <div style="display:inline-block;background:#6366f1;border-radius:10px;padding:8px 12px;margin-bottom:20px;">
                <span style="color:#fff;font-size:16px;font-weight:700;">✦ InterviewHub</span>
              </div>
            </div>

            <!-- Body -->
            <div style="padding:24px 32px 32px;">
              <h1 style="color:#f0f0f5;font-size:22px;font-weight:700;margin:0 0 8px;">Reset your password</h1>
              <p style="color:#8b8b9e;font-size:15px;line-height:1.6;margin:0 0 24px;">
                Hey ${name}, we received a request to reset your password. Click the button below to choose a new password.
              </p>

              <a href="${resetUrl}" 
                 style="display:inline-block;background:#6366f1;color:#fff;text-decoration:none;padding:12px 28px;border-radius:10px;font-size:14px;font-weight:600;margin-bottom:24px;">
                Reset Password
              </a>

              <p style="color:#5a5a6e;font-size:13px;line-height:1.6;margin:24px 0 0;">
                If you didn't request this, you can safely ignore this email. This link expires in 15 minutes.
              </p>

              <div style="border-top:1px solid rgba(255,255,255,0.06);margin-top:24px;padding-top:16px;">
                <p style="color:#3a3a4e;font-size:12px;margin:0;">
                  Can't click the button? Copy this URL:<br>
                  <span style="color:#6366f1;word-break:break-all;">${resetUrl}</span>
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `;

    try {
      await emailTransporter.sendMail({
        from: this.from,
        to,
        subject: "Reset your InterviewHub password",
        html,
      });
      logger.info("Password reset email sent", { to });
    } catch (error) {
      logger.error("Failed to send password reset email", error, { to });
      // Don't throw — we return a success message either way (security)
    }
  }
}

export const emailService = new EmailService();
