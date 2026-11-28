export const welcomeEmail = ({ name, appUrl }) => {
  const year = new Date().getFullYear();
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to DocMind AI</title>
  </head>
  
  <body style="margin:0;padding:0;background:#f1f5f9;font-family:Arial,sans-serif;">
  
    <table width="100%" cellpadding="0" cellspacing="0" border="0"
      style="background:#f1f5f9;padding:35px 12px;">
      <tr>
        <td align="center">
  
          <table width="100%" cellpadding="0" cellspacing="0" border="0"
            style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;">
  
            <!-- HEADER -->
            <tr>
              <td align="center" style="background:#101827;padding:35px 20px;">
  
                <h1 style="color:#60a5fa;margin:0;font-size:28px;">
                  DocMind AI
                </h1>
  
                <p style="color:#93c5fd;font-size:12px;letter-spacing:2px;margin-top:15px;">
                  WELCOME ABOARD
                </p>
  
                <h2 style="color:#ffffff;font-size:25px;line-height:1.4;margin:15px 0;">
                  Your documents. Your AI assistant.
                </h2>
  
                <p style="color:#cbd5e1;font-size:14px;line-height:1.6;">
                  A smarter way to understand your documents starts here.
                </p>
  
              </td>
            </tr>
  
            <!-- MAIN CONTENT -->
            <tr>
              <td style="padding:35px 30px;color:#334155;">
  
                <h2 style="color:#111827;font-size:22px;">
                  Hello, ${name}! 👋
                </h2>
  
                <p style="font-size:15px;line-height:1.8;color:#475569;">
                  Welcome to DocMind AI! We're excited to have you on board.
                  Your account has been successfully created.
                </p>
  
                <p style="font-size:15px;line-height:1.8;color:#475569;">
                  You can now upload your documents, ask questions, and get
                  AI-powered answers in seconds. Your documents are ready
                  to become more useful than ever.
                </p>
  
                <!-- FEATURES -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="background:#f8fafc;border-radius:10px;padding:20px;margin-top:25px;">
  
                  <tr>
                    <td>
                      <h3 style="color:#111827;font-size:17px;margin-top:0;">
                        What you can do with DocMind AI
                      </h3>
  
                      <p style="font-size:14px;line-height:2;color:#475569;margin-bottom:0;">
                        📄 &nbsp; Upload and manage your PDF documents<br>
                        🧠 &nbsp; Ask questions and get intelligent answers<br>
                        💬 &nbsp; Continue your conversations anytime
                      </p>
                    </td>
                  </tr>
  
                </table>
  
                <!-- CTA BUTTON -->
                <table width="100%" cellpadding="0" cellspacing="0" border="0"
                  style="margin-top:30px;">
  
                  <tr>
                    <td align="center">
  
                      <a href="${appUrl}"
                        style="display:inline-block;background:#2563eb;
                        color:#ffffff;text-decoration:none;padding:15px 28px;
                        border-radius:8px;font-weight:bold;font-size:14px;">
                        Get Started with DocMind AI →
                      </a>
  
                    </td>
                  </tr>
  
                </table>
  
                <p style="font-size:13px;color:#64748b;line-height:1.7;margin-top:30px;">
                  We're glad you're here. Happy exploring!
                </p>
  
                <p style="font-size:14px;color:#475569;line-height:1.7;">
                  Best regards,<br>
                  <strong style="color:#111827;">The DocMind AI Team</strong>
                </p>
  
              </td>
            </tr>
  
            <!-- FOOTER -->
            <tr>
              <td align="center"
                style="background:#101827;padding:25px;color:#94a3b8;">
  
                <strong style="color:#ffffff;font-size:16px;">
                  DocMind AI
                </strong>
  
                <p style="font-size:12px;line-height:1.6;">
                  Your intelligent document assistant.
                </p>  
  
                <p style="font-size:11px;color:#64748b;">
                  © ${year} DocMind AI. All rights reserved.
                </p>
  
              </td>
            </tr>
  
          </table>
  
        </td>
      </tr>
    </table>
  
  </body>
  </html>
  `;
};

export default welcomeEmail;
