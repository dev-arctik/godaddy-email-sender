/**
 * Generate HTML email template for testing
 * @param {Object} data - Email data
 * @param {string} data.recipientName - Name of recipient
 * @param {string} data.message - Custom message
 * @param {string} data.testNumber - Test number/ID
 */
const getTestEmailTemplate = (data) => {
    const { recipientName, message, testNumber } = data;

    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Email Test</title>
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f3f4f6;">
      <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 40px 30px;">
        
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #2563eb; margin: 0; font-size: 32px;">✅ Email Test Successful!</h1>
        </div>

        <!-- Main Content -->
        <div style="color: #374151; line-height: 1.6;">
          <p style="font-size: 18px; margin-bottom: 20px;">
            Hi <strong>${recipientName || 'There'}</strong>,
          </p>

          <p style="font-size: 16px; margin-bottom: 20px;">
            This is a test email from your GoDaddy email integration project. 
            If you're reading this, it means your email configuration is working perfectly! 🎉
          </p>

          <!-- Test Details -->
          <div style="background-color: #eff6ff; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #2563eb;">
            <h3 style="color: #1e40af; margin-top: 0; font-size: 18px;">📋 Test Details</h3>
            <table style="width: 100%; font-size: 14px; color: #1e3a8a;">
              <tr>
                <td style="padding: 8px 0;"><strong>Test Number:</strong></td>
                <td style="padding: 8px 0;">${testNumber || 'N/A'}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0;"><strong>Sent At:</strong></td>
                <td style="padding: 8px 0;">${new Date().toLocaleString()}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0;"><strong>Server Time:</strong></td>
                <td style="padding: 8px 0;">${new Date().toISOString()}</td>
              </tr>
            </table>
          </div>

          <!-- Custom Message -->
          ${message ? `
            <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #22c55e;">
              <h3 style="color: #15803d; margin-top: 0; font-size: 18px;">💬 Custom Message</h3>
              <p style="margin: 0; color: #166534; font-size: 15px;">${message}</p>
            </div>
          ` : ''}

          <!-- Success Indicators -->
          <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 30px 0;">
            <h3 style="color: #15803d; margin-top: 0; font-size: 18px;">✨ What This Proves</h3>
            <ul style="margin: 10px 0; padding-left: 20px; color: #166534;">
              <li style="margin: 8px 0;">✅ GoDaddy SMTP connection is working</li>
              <li style="margin: 8px 0;">✅ Nodemailer is configured correctly</li>
              <li style="margin: 8px 0;">✅ Email authentication is successful</li>
              <li style="margin: 8px 0;">✅ HTML email rendering works</li>
              <li style="margin: 8px 0;">✅ Your API endpoint is functional</li>
            </ul>
          </div>

          <p style="font-size: 16px; margin-top: 30px;">
            <strong>Next Steps:</strong> You can now integrate this email functionality into your main project!
          </p>

          <p style="font-size: 16px; margin-top: 20px;">
            Best regards,<br/>
            <strong style="color: #2563eb;">Your Test Email System</strong>
          </p>
        </div>

        <!-- Footer -->
        <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center;">
          <p style="font-size: 12px; color: #9ca3af; margin: 0;">
            This is an automated test email from your GoDaddy Email Test Project
          </p>
          <p style="font-size: 12px; color: #9ca3af; margin: 8px 0 0 0;">
            Sent at: ${new Date().toLocaleString()}
          </p>
        </div>

      </div>
    </body>
    </html>
  `;
};

module.exports = { getTestEmailTemplate };
