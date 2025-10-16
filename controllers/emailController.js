const { createEmailTransporter, verifyConnection } = require('../config/emailConfig');
const { getTestEmailTemplate } = require('../templates/testEmailTemplate');

/**
 * Test SMTP connection
 */
const testConnection = async (req, res) => {
    try {
        console.log('\n🔍 Testing SMTP connection...');
        const result = await verifyConnection();

        if (result.success) {
            return res.status(200).json({
                success: true,
                message: 'SMTP connection verified successfully',
                timestamp: new Date().toISOString()
            });
        } else {
            return res.status(500).json({
                success: false,
                message: 'SMTP connection failed',
                error: result.error,
                timestamp: new Date().toISOString()
            });
        }
    } catch (error) {
        console.error('❌ Connection test error:', error);
        return res.status(500).json({
            success: false,
            message: 'Error testing connection',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Send test email
 */
const sendTestEmail = async (req, res) => {
    try {
        const {
            recipientEmail,
            recipientName,
            subject,
            message,
            testNumber
        } = req.body;

        // Validation
        if (!recipientEmail) {
            return res.status(400).json({
                success: false,
                message: 'recipientEmail is required',
                timestamp: new Date().toISOString()
            });
        }

        console.log('\n📤 Sending test email...');
        console.log('   To:', recipientEmail);
        console.log('   Subject:', subject || 'GoDaddy Email Test');

        // Create transporter
        const transporter = createEmailTransporter();

        // Generate email HTML
        const emailHtml = getTestEmailTemplate({
            recipientName: recipientName || 'User',
            message: message || '',
            testNumber: testNumber || Date.now().toString()
        });

        // Email options
        const mailOptions = {
            from: `"Test Email System" <${process.env.EMAIL_USER}>`,
            to: recipientEmail,
            subject: subject || '✅ GoDaddy Email Test - Success!',
            html: emailHtml,
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);

        console.log('✅ Email sent successfully!');
        console.log('   Message ID:', info.messageId);

        return res.status(200).json({
            success: true,
            message: 'Email sent successfully',
            data: {
                messageId: info.messageId,
                recipient: recipientEmail,
                accepted: info.accepted,
                rejected: info.rejected,
                response: info.response
            },
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error sending email:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to send email',
            error: error.message,
            details: error.toString(),
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Send simple plain text email
 */
const sendSimpleEmail = async (req, res) => {
    try {
        const { recipientEmail, subject, text } = req.body;

        // Validation
        if (!recipientEmail || !text) {
            return res.status(400).json({
                success: false,
                message: 'recipientEmail and text are required',
                timestamp: new Date().toISOString()
            });
        }

        console.log('\n📤 Sending simple email...');
        console.log('   To:', recipientEmail);

        // Create transporter
        const transporter = createEmailTransporter();

        // Email options
        const mailOptions = {
            from: `"Test Email System" <${process.env.EMAIL_USER}>`,
            to: recipientEmail,
            subject: subject || 'Simple Test Email',
            text: text,
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);

        console.log('✅ Simple email sent successfully!');

        return res.status(200).json({
            success: true,
            message: 'Simple email sent successfully',
            data: {
                messageId: info.messageId,
                recipient: recipientEmail
            },
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('❌ Error sending simple email:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to send simple email',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
};

/**
 * Get email configuration (without sensitive data)
 */
const getEmailConfig = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            config: {
                host: process.env.EMAIL_HOST,
                port: process.env.EMAIL_PORT,
                secure: process.env.EMAIL_SECURE,
                user: process.env.EMAIL_USER,
                passwordSet: !!process.env.EMAIL_PASSWORD
            },
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error fetching config',
            error: error.message,
            timestamp: new Date().toISOString()
        });
    }
};

module.exports = {
    testConnection,
    sendTestEmail,
    sendSimpleEmail,
    getEmailConfig
};
