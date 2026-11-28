export const forgotPasswordEmail = ({ name, otp }) => {
  const year = new Date().getFullYear();

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Password Reset Code</title>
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

              <h1 style="color:#60a5fa;margin:0;font-size:27px;">
                DocMind AI
              </h1>

              <p style="color:#93c5fd;font-size:12px;letter-spacing:2px;">
                ACCOUNT SECURITY
              </p>

              <h2 style="color:#ffffff;font-size:25px;">
                Password Reset
              </h2>

              <p style="color:#cbd5e1;font-size:14px;">
                Verify your identity to reset your password.
              </p>

            </td>
          </tr>

          <!-- MAIN CONTENT -->
          <tr>
            <td style="padding:35px 30px;color:#334155;">

              <h2 style="color:#111827;font-size:22px;">
                Hello, ${name}!
              </h2>

              <p style="font-size:15px;line-height:1.8;color:#475569;">
                We received a request to reset your DocMind AI account password.
                Use the verification code below to continue.
              </p>

              <!-- OTP -->
              <table width="100%" cellpadding="0" cellspacing="0"
                style="background:#f8fafc;border-radius:10px;padding:25px;">

                <tr>
                  <td align="center">

                    <p style="font-size:14px;color:#475569;">
                      Your verification code
                    </p>

                    <h1 style="color:#2563eb;font-size:36px;letter-spacing:10px;margin:15px 0;">
                      ${otp}
                    </h1>

                    <p style="font-size:13px;color:#64748b;">
                      This code expires in 10 minutes.
                    </p>

                  </td>
                </tr>

              </table>

              <p style="font-size:14px;line-height:1.8;margin-top:25px;color:#475569;">
                If you didn't request a password reset, you can safely
                ignore this email. Your password will remain unchanged.
              </p>

              <p style="font-size:12px;color:#64748b;line-height:1.7;">
                For your security, never share this verification code with anyone.
              </p>

            </td>
          </tr>

          <!-- FOOTER -->
          <tr>
            <td align="center"
              style="background:#101827;padding:25px;color:#94a3b8;">

              <strong style="color:#ffffff;">
                DocMind AI
              </strong>

              <p style="font-size:12px;">
                Your intelligent document assistant.
              </p>

              <p style="font-size:11px;">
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

export default forgotPasswordEmail;
