import { Injectable, Logger } from '@nestjs/common';

interface SendMailOptions {
  to: string;
  subject: string;
  html: string;
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly resendApiKey = process.env.RESEND_API_KEY;
  private readonly fromEmail = process.env.MAIL_FROM || 'QR Menu <noreply@qrmenu.com>';
  private readonly appUrl = process.env.APP_URL || 'http://localhost:3000';

  async send(options: SendMailOptions): Promise<void> {
    if (this.resendApiKey) {
      await this.sendWithResend(options);
    } else {
      this.logEmail(options);
    }
  }

  private async sendWithResend(options: SendMailOptions): Promise<void> {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: this.fromEmail,
          to: options.to,
          subject: options.subject,
          html: options.html,
        }),
      });

      if (!res.ok) {
        const error = await res.text();
        this.logger.error(`Resend API error: ${error}`);
        throw new Error('Email gonderilemedi');
      }

      this.logger.log(`Email gonderildi: ${options.to}`);
    } catch (error) {
      this.logger.error(`Email gonderme hatasi: ${error}`);
      throw error;
    }
  }

  private logEmail(options: SendMailOptions): void {
    this.logger.warn('=== EMAIL (RESEND_API_KEY ayarlanmamis - konsola yazdiriliyor) ===');
    this.logger.warn(`To: ${options.to}`);
    this.logger.warn(`Subject: ${options.subject}`);
    this.logger.warn(`Body: ${options.html}`);
    this.logger.warn('=== EMAIL SONU ===');
  }

  async sendPasswordReset(to: string, token: string): Promise<void> {
    const resetUrl = `${this.appUrl}/reset-password?token=${token}`;

    await this.send({
      to,
      subject: 'Sifrenizi Sifirlayin - QR Menu',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1f2937;">Sifre Sifirlama</h2>
          <p style="color: #4b5563;">Sifrenizi sifirlamak icin asagidaki butona tiklayin.</p>
          <a href="${resetUrl}" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 16px 0;">Sifremi Sifirla</a>
          <p style="color: #9ca3af; font-size: 14px;">Bu link 1 saat icinde gecerliligini yitirecektir.</p>
          <p style="color: #9ca3af; font-size: 14px;">Eger siz bu istegi yapmadiyseniz, bu emaili gormezden gelebilirsiniz.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #9ca3af; font-size: 12px;">QR Menu - Dijital menu cozumu</p>
        </div>
      `,
    });
  }

  async sendEmailVerification(to: string, token: string): Promise<void> {
    const verifyUrl = `${this.appUrl}/verify-email?token=${token}`;

    await this.send({
      to,
      subject: 'Email Adresinizi Dogrulayin - QR Menu',
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #1f2937;">Email Dogrulama</h2>
          <p style="color: #4b5563;">QR Menu hesabinizi aktiflesirmek icin email adresinizi dogrulayin.</p>
          <a href="${verifyUrl}" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600; margin: 16px 0;">Email Adresimi Dogrula</a>
          <p style="color: #9ca3af; font-size: 14px;">Bu link 24 saat icinde gecerliligini yitirecektir.</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 24px 0;" />
          <p style="color: #9ca3af; font-size: 12px;">QR Menu - Dijital menu cozumu</p>
        </div>
      `,
    });
  }
}
