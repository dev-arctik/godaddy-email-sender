const express = require('express');
const router = express.Router();
const {
    testConnection,
    sendTestEmail,
    sendSimpleEmail,
    getEmailConfig
} = require('../controllers/emailController');

// Test SMTP connection
router.get('/test-connection', testConnection);

// Get email configuration
router.get('/config', getEmailConfig);

// Send HTML test email
router.post('/send-test', sendTestEmail);

// Send simple plain text email
router.post('/send-simple', sendSimpleEmail);

module.exports = router;
