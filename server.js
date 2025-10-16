const express = require('express');
const cors = require('cors');
require('dotenv').config();

const emailRoutes = require('./routes/emailRoutes');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
app.use((req, res, next) => {
    console.log(`\n📍 ${req.method} ${req.path}`);
    console.log('   Time:', new Date().toISOString());
    if (req.body && Object.keys(req.body).length > 0) {
        console.log('   Body:', JSON.stringify(req.body, null, 2));
    }
    next();
});

// Routes
app.use('/api/email', emailRoutes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'GoDaddy Email Test API',
        version: '1.0.0',
        status: 'running',
        endpoints: {
            testConnection: 'GET /api/email/test-connection',
            getConfig: 'GET /api/email/config',
            sendTestEmail: 'POST /api/email/send-test',
            sendSimpleEmail: 'POST /api/email/send-simple'
        },
        timestamp: new Date().toISOString()
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.path,
        timestamp: new Date().toISOString()
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: err.message,
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log('\n' + '='.repeat(60));
    console.log('🚀 GoDaddy Email Test Server Started');
    console.log('='.repeat(60));
    console.log(`📍 Server running on: http://localhost:${PORT}`);
    console.log(`🌐 API Base URL: http://localhost:${PORT}/api/email`);
    console.log(`📧 Email User: ${process.env.EMAIL_USER}`);
    console.log(`🔒 Password Set: ${process.env.EMAIL_PASSWORD ? 'Yes' : 'No'}`);
    console.log('='.repeat(60) + '\n');
    console.log('📝 Available Endpoints:');
    console.log('   GET  /');
    console.log('   GET  /health');
    console.log('   GET  /api/email/test-connection');
    console.log('   GET  /api/email/config');
    console.log('   POST /api/email/send-test');
    console.log('   POST /api/email/send-simple');
    console.log('\n' + '='.repeat(60) + '\n');
});

module.exports = app;
