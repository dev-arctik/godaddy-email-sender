const nodemailer = require('nodemailer');
require('dotenv').config();

/**
 * Create and return email transporter for GoDaddy
 */
const createEmailTransporter = () => {
    const config = {
        host: process.env.EMAIL_HOST || 'smtpout.secureserver.net',
        port: parseInt(process.env.EMAIL_PORT) || 465,
        secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for 587
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASSWORD,
        },
        tls: {
            rejectUnauthorized: false
        }
    };

    console.log('📧 Email Transporter Configuration:');
    console.log('   Host:', config.host);
    console.log('   Port:', config.port);
    console.log('   Secure:', config.secure);
    console.log('   User:', config.auth.user);
    console.log('   Password:', config.auth.pass ? '✅ Set' : '❌ Missing');

    return nodemailer.createTransport(config);
};

/**
 * Verify SMTP connection
 */
const verifyConnection = async () => {
    try {
        const transporter = createEmailTransporter();
        await transporter.verify();
        console.log('✅ SMTP connection verified successfully!');
        return { success: true, message: 'SMTP connection verified' };
    } catch (error) {
        console.error('❌ SMTP connection failed:', error.message);
        return { success: false, error: error.message };
    }
};

module.exports = {
    createEmailTransporter,
    verifyConnection
};
