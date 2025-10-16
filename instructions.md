# GoDaddy Email Test Project - Complete Setup Guide

## 📋 Project Overview

This is a standalone Node.js project to test GoDaddy Professional Email integration with Nodemailer. You'll be able to send test emails via Postman API calls.

---

## 🎯 Project Goals

- ✅ Test GoDaddy SMTP connection with Nodemailer
- ✅ Send test emails via REST API
- ✅ Verify email delivery and formatting
- ✅ No dependencies on any other project

---

## 📁 Project Structure

Create this folder structure:

```
godaddy-email-test/
├── .env
├── .gitignore
├── package.json
├── server.js
├── config/
│   └── emailConfig.js
├── routes/
│   └── emailRoutes.js
├── controllers/
│   └── emailController.js
├── templates/
│   └── testEmailTemplate.js
└── README.md
```

---

## 🚀 Step-by-Step Implementation

### **STEP 1: Initialize Project**

Create a new directory and initialize npm:

```bash
mkdir godaddy-email-test
cd godaddy-email-test
npm init -y
```

---

### **STEP 2: Install Dependencies**

Install required packages:

```bash
npm install express nodemailer dotenv cors
npm install --save-dev nodemon
```

**Package purposes:**
- `express` - Web framework for API endpoints
- `nodemailer` - Email sending library
- `dotenv` - Environment variable management
- `cors` - Enable CORS for API testing
- `nodemon` - Auto-restart server on file changes (dev only)

---

### **STEP 3: Create `.gitignore` File**

**File:** `.gitignore`

```gitignore
# Dependencies
node_modules/

# Environment variables
.env
.env.local
.env.production

# Logs
logs
*.log
npm-debug.log*

# OS files
.DS_Store
Thumbs.db

# IDE files
.vscode/
.idea/
*.swp
*.swo
```

---

### **STEP 4: Create `.env` File**

**File:** `.env`

```env
# Server Configuration
PORT=5000

# GoDaddy Email Configuration
EMAIL_HOST=smtpout.secureserver.net
EMAIL_PORT=465
EMAIL_SECURE=true
EMAIL_USER=your-email@yourdomain.com
EMAIL_PASSWORD=your-godaddy-password

# App Configuration
APP_NAME=GoDaddy Email Test
```

**⚠️ IMPORTANT:** Replace `your-email@yourdomain.com` and `your-godaddy-password` with your actual GoDaddy credentials.

---

### **STEP 5: Update `package.json`**

**File:** `package.json`

Add scripts section:

```json
{
  "name": "godaddy-email-test",
  "version": "1.0.0",
  "description": "Test GoDaddy email integration with Nodemailer",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "test": "node server.js"
  },
  "keywords": ["email", "nodemailer", "godaddy", "smtp"],
  "author": "Your Name",
  "license": "ISC",
  "dependencies": {
    "express": "^4.18.2",
    "nodemailer": "^6.9.7",
    "dotenv": "^16.3.1",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

---

### **STEP 6: Create Email Configuration**

**File:** `config/emailConfig.js`

```javascript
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
```

---

### **STEP 7: Create Email Template**

**File:** `templates/testEmailTemplate.js`

```javascript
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
```

---

### **STEP 8: Create Email Controller**

**File:** `controllers/emailController.js`

```javascript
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
```

---

### **STEP 9: Create Email Routes**

**File:** `routes/emailRoutes.js`

```javascript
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
```

---

### **STEP 10: Create Main Server File**

**File:** `server.js`

```javascript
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
  if (Object.keys(req.body).length > 0) {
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
```

---

### **STEP 11: Create README**

**File:** `README.md`

```markdown
# GoDaddy Email Test Project

A standalone Node.js project to test GoDaddy Professional Email integration with Nodemailer.

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```

2. Configure `.env` file with your GoDaddy credentials

3. Start server:
   ```bash
   npm run dev
   ```

4. Test with Postman (see API documentation below)

## API Endpoints

All endpoints are prefixed with `/api/email`

### 1. Test Connection
- **Method:** GET
- **URL:** `http://localhost:5000/api/email/test-connection`
- **Description:** Verify SMTP connection

### 2. Get Configuration
- **Method:** GET
- **URL:** `http://localhost:5000/api/email/config`
- **Description:** View current email configuration

### 3. Send Test Email (HTML)
- **Method:** POST
- **URL:** `http://localhost:5000/api/email/send-test`
- **Body (JSON):**
  ```json
  {
    "recipientEmail": "test@example.com",
    "recipientName": "John Doe",
    "subject": "Test Email",
    "message": "This is a test message",
    "testNumber": "001"
  }
  ```

### 4. Send Simple Email (Plain Text)
- **Method:** POST
- **URL:** `http://localhost:5000/api/email/send-simple`
- **Body (JSON):**
  ```json
  {
    "recipientEmail": "test@example.com",
    "subject": "Simple Test",
    "text": "This is plain text content"
  }
  ```

## Troubleshooting

- Check `.env` file has correct credentials
- Verify EMAIL_USER is full email address
- Try port 587 if 465 doesn't work
- Check server logs for detailed error messages
```

---

## 🧪 Testing Instructions for Postman

### **Test 1: Check Server Status**

**Request:**
```
GET http://localhost:5000/
```

**Expected Response:**
```json
{
  "message": "GoDaddy Email Test API",
  "version": "1.0.0",
  "status": "running",
  "endpoints": { ... }
}
```

---

### **Test 2: Test SMTP Connection**

**Request:**
```
GET http://localhost:5000/api/email/test-connection
```

**Expected Response (Success):**
```json
{
  "success": true,
  "message": "SMTP connection verified successfully",
  "timestamp": "2025-10-16T..."
}
```

---

### **Test 3: Send HTML Test Email**

**Request:**
```
POST http://localhost:5000/api/email/send-test
Content-Type: application/json

{
  "recipientEmail": "your-test-email@gmail.com",
  "recipientName": "Test User",
  "subject": "My First Test Email",
  "message": "This is working perfectly!",
  "testNumber": "001"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "data": {
    "messageId": "<abc123@smtpout.secureserver.net>",
    "recipient": "your-test-email@gmail.com",
    "accepted": ["your-test-email@gmail.com"],
    "rejected": []
  }
}
```

---

### **Test 4: Send Simple Plain Text Email**

**Request:**
```
POST http://localhost:5000/api/email/send-simple
Content-Type: application/json

{
  "recipientEmail": "your-test-email@gmail.com",
  "subject": "Simple Test",
  "text": "This is a plain text email without HTML formatting."
}
```

---

## 🚀 Running the Project

### **Start Development Server:**
```bash
npm run dev
```

### **Start Production Server:**
```bash
npm start
```

### **Expected Console Output:**
```
============================================================
🚀 GoDaddy Email Test Server Started
============================================================
📍 Server running on: http://localhost:5000
🌐 API Base URL: http://localhost:5000/api/email
📧 Email User: support@betterparentingplan.com
🔒 Password Set: Yes
============================================================

📝 Available Endpoints:
   GET  /
   GET  /health
   GET  /api/email/test-connection
   GET  /api/email/config
   POST /api/email/send-test
   POST /api/email/send-simple

============================================================
```

---

## 🔧 Configuration Options

### **Using Port 587 Instead of 465**

If port 465 doesn't work, update `.env`:

```env
EMAIL_PORT=587
EMAIL_SECURE=false
```

---

## ✅ Success Criteria

Your setup is working if:

1. ✅ Server starts without errors
2. ✅ `/api/email/test-connection` returns success
3. ✅ Test email arrives in recipient's inbox
4. ✅ HTML formatting displays correctly
5. ✅ No authentication errors in logs

---

## 🐛 Common Errors and Solutions

### Error: "Invalid login"
**Solution:** Check EMAIL_USER is full email address and password is correct

### Error: "ETIMEDOUT" or "ECONNREFUSED"
**Solution:** Try port 587 instead of 465

### Error: "Missing credentials"
**Solution:** Verify `.env` file exists and has EMAIL_USER and EMAIL_PASSWORD set

---
