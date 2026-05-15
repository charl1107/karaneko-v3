<<<<<<< HEAD
// lib/email.ts - Updated for Brevo (Sendinblue)
import * as brevo from '@getbrevo/brevo';

const apiInstance = new brevo.TransactionalEmailsApi();
apiInstance.setApiKey(
  brevo.TransactionalEmailsApiApiKeys.apiKey,
  process.env.BREVO_API_KEY!
);
=======
// lib/email.ts - Brevo with detailed error logging
import { BrevoClient } from '@getbrevo/brevo';

const apiKey = process.env.BREVO_API_KEY;

if (!apiKey) {
  console.error("❌ BREVO_API_KEY is missing in .env");
}

const brevo = new BrevoClient({
  apiKey: apiKey || "",
});
>>>>>>> 7df1e44 (fixing)

export async function sendVerificationEmail(
  to: string,
  username: string,
  code: string
): Promise<{ success: boolean; error?: string }> {
  
<<<<<<< HEAD
  const senderEmail = process.env.BREVO_SENDER_EMAIL || "noreply@yourdomain.com";
  const senderName = "Karaneko";

  if (!process.env.BREVO_API_KEY) {
    console.error("BREVO_API_KEY is not set");
    return { success: false, error: "Email service not configured" };
  }

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
</head>
<body style="margin:0;padding:0;background:#0a0a0f;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <div style="max-width:480px;margin:40px auto;background:#1a1a26;border-radius:16px;overflow:hidden;border:1px solid rgba(124,58,237,0.3);">
    
    <!-- Header -->
    <div style="background:linear-gradient(135deg,#7c3aed,#a855f7);padding:32px;text-align:center;">
      <div style="font-size:32px;margin-bottom:8px;">🎤</div>
      <h1 style="color:white;margin:0;font-size:24px;font-weight:800;letter-spacing:-0.5px;">Karaneko</h1>
      <p style="color:rgba(255,255,255,0.8);margin:6px 0 0;font-size:14px;">Sing Your Heart Out</p>
    </div>

    <!-- Body -->
    <div style="padding:32px;">
      <p style="color:#e0e0f0;font-size:16px;margin:0 0 8px;">Hey <strong>${username}</strong> 👋</p>
      <p style="color:#9090b0;font-size:14px;margin:0 0 28px;line-height:1.6;">
        Welcome to Karaneko! Use the verification code below to activate your account.
        This code expires in <strong style="color:#a855f7;">15 minutes</strong>.
      </p>

      <!-- Code box -->
      <div style="background:#0a0a14;border:2px solid rgba(124,58,237,0.5);border-radius:12px;padding:24px;text-align:center;margin-bottom:28px;">
        <p style="color:#9090b0;font-size:12px;margin:0 0 12px;text-transform:uppercase;letter-spacing:2px;">Verification Code</p>
        <div style="font-size:44px;font-weight:900;letter-spacing:12px;color:#a855f7;font-family:monospace;">${code}</div>
      </div>

      <p style="color:#606080;font-size:12px;margin:0;line-height:1.6;">
        If you didn't create an account on Karaneko, you can safely ignore this email.
        <br>This code is valid for one use only.
      </p>
    </div>

    <!-- Footer -->
    <div style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);text-align:center;">
      <p style="color:#404060;font-size:11px;margin:0;">© Karaneko • Sing Your Heart Out</p>
    </div>
  </div>
</body>
</html>`;

  try {
    const sendSmtpEmail = new brevo.SendSmtpEmail({
      subject: `${code} — Your Karaneko verification code`,
      htmlContent: html,
=======
  const senderEmail = process.env.BREVO_SENDER_EMAIL || "noreply@karaneko.com";
  const senderName = "Karaneko";

  if (!apiKey) {
    return { success: false, error: "Email service not configured (missing API key)" };
  }

  const htmlContent = `... same HTML as before ...`;   // keep your current HTML

  try {
    await brevo.transactionalEmails.sendTransacEmail({
      subject: `${code} — Karaneko Verification Code`,
      htmlContent: htmlContent,
>>>>>>> 7df1e44 (fixing)
      sender: { name: senderName, email: senderEmail },
      to: [{ email: to }],
    });

<<<<<<< HEAD
    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    console.log("Brevo email sent successfully:", data);
    return { success: true };

  } catch (err: any) {
    console.error("Brevo API error:", err?.response?.body || err);
    return { 
      success: false, 
      error: err?.response?.body?.message || "Failed to send verification email" 
    };
=======
    console.log(`✅ Brevo email sent successfully to ${to}`);
    return { success: true };

  } catch (error: unknown) {
    // === IMPROVED ERROR LOGGING ===
   
  const err = error as {
    statusCode?: number;
    response?: {
      status?: number;
      body?: unknown;
    };
    body?: {
      message?: string;
    };
    message?: string;
  };

  console.error("❌ Full Brevo Error:");
  console.error("Status:", err?.statusCode || err?.response?.status);
  console.error("Body:", err?.body || err?.response?.body);
  console.error("Message:", err?.message);

  let userMessage = "Failed to send verification email.";

  if (
    err?.body?.message?.includes("sender") ||
    err?.statusCode === 400
  ) {
    userMessage =
      "Sender email is not verified in Brevo. Please check your Brevo dashboard.";
  } else if (err?.statusCode === 401) {
    userMessage = "Invalid Brevo API key.";
  } else if (err?.statusCode === 429) {
    userMessage = "Too many requests. Please wait a moment.";
>>>>>>> 7df1e44 (fixing)
  }

  return {
    success: false,
    error: userMessage,
  };
}
}

// Keep your generateVerificationCode function
export function generateVerificationCode(): string {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return String(arr[0] % 1000000).padStart(6, "0");
}