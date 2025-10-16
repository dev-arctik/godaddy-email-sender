# GoDaddy Email Test Project

A complete Node.js email service for GoDaddy Professional Email integration using Nodemailer. Features REST API endpoints for sending beautiful HTML emails, plain text notifications, SMTP connection testing, and email configuration management. Includes comprehensive testing suite with Postman collection and detailed troubleshooting guide.

## 🚀 Quick Start

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure Environment Variables
Create a `.env` file in the project root with your GoDaddy credentials:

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

**⚠️ IMPORTANT:** Replace `your-email@yourdomain.com` and `your-godaddy-password` with your actual GoDaddy Professional Email credentials.

### Step 3: Start the Server
```bash
npm run dev
```

You should see:
```
============================================================
🚀 GoDaddy Email Test Server Started
============================================================
📍 Server running on: http://localhost:5000
🌐 API Base URL: http://localhost:5000/api/email
📧 Email User: your-email@yourdomain.com
🔒 Password Set: Yes
============================================================
```

### Step 4: Import Postman Collection
1. Import the `GoDaddy_Email_Test.postman_collection.json` file into Postman
2. Update the `testEmail` variable with your test email address

## 🧪 Step-by-Step Testing Guide

### Test 1: Verify Server Health
**Request:** `GET http://localhost:5000/health`

**Expected Response:**
```json
{
  "status": "healthy",
  "uptime": 45.1234567,
  "timestamp": "2025-10-16T11:10:30.123Z"
}
```

### Test 2: Check Email Configuration
**Request:** `GET http://localhost:5000/api/email/config`

**Expected Success Response:**
```json
{
  "success": true,
  "config": {
    "host": "smtpout.secureserver.net",
    "port": "465",
    "secure": "true",
    "user": "your-email@yourdomain.com",
    "passwordSet": true
  },
  "timestamp": "2025-10-16T11:10:30.123Z"
}
```

**✅ Success Indicators:**
- Status: 200
- `passwordSet: true`
- Your email address visible in `user` field

### Test 3: Test SMTP Connection ⭐ **CRITICAL TEST**
**Request:** `GET http://localhost:5000/api/email/test-connection`

**Expected Success Response:**
```json
{
  "success": true,
  "message": "SMTP connection verified successfully",
  "timestamp": "2025-10-16T11:10:30.123Z"
}
```

**Expected Server Console Output:**
```
🔍 Testing SMTP connection...
📧 Email Transporter Configuration:
   Host: smtpout.secureserver.net
   Port: 465
   Secure: true
   User: your-email@yourdomain.com
   Password: ✅ Set
✅ SMTP connection verified successfully!
```

### Test 4: Send HTML Test Email 🎉
**Request:** `POST http://localhost:5000/api/email/send-test`

**Headers:** `Content-Type: application/json`

**Body:**
```json
{
  "recipientEmail": "your-test-email@gmail.com",
  "recipientName": "Test User",
  "subject": "My First GoDaddy Test Email",
  "message": "This is working perfectly! 🎉",
  "testNumber": "001"
}
```

**Expected Success Response:**
```json
{
  "success": true,
  "message": "Email sent successfully",
  "data": {
    "messageId": "<abc123@smtpout.secureserver.net>",
    "recipient": "your-test-email@gmail.com",
    "accepted": ["your-test-email@gmail.com"],
    "rejected": [],
    "response": "250 Message received"
  },
  "timestamp": "2025-10-16T11:10:30.123Z"
}
```

**Expected Server Console Output:**
```
📤 Sending test email...
   To: your-test-email@gmail.com
   Subject: My First GoDaddy Test Email
📧 Email Transporter Configuration:
   Host: smtpout.secureserver.net
   Port: 465
   Secure: true
   User: your-email@yourdomain.com
   Password: ✅ Set
✅ Email sent successfully!
   Message ID: <abc123@smtpout.secureserver.net>
```

### Test 5: Send Simple Text Email
**Request:** `POST http://localhost:5000/api/email/send-simple`

**Headers:** `Content-Type: application/json`

**Body:**
```json
{
  "recipientEmail": "your-test-email@gmail.com",
  "subject": "Simple Test Email",
  "text": "This is a plain text email without HTML formatting. Perfect for notifications!"
}
```

**Expected Success Response:**
```json
{
  "success": true,
  "message": "Simple email sent successfully",
  "data": {
    "messageId": "<def456@smtpout.secureserver.net>",
    "recipient": "your-test-email@gmail.com"
  },
  "timestamp": "2025-10-16T11:10:30.123Z"
}
```

## 📧 What to Expect in Your Inbox

### HTML Email Features:
- ✅ Beautiful professional design with GoDaddy branding
- ✅ Dynamic content injection (recipient name, custom message)
- ✅ Test details with timestamps
- ✅ Success indicators showing what's working
- ✅ Responsive layout for mobile devices

### Plain Text Email:
- ✅ Simple, clean text formatting
- ✅ Perfect for system notifications
- ✅ No HTML dependencies

## 🚨 Troubleshooting Guide

### Issue 1: "passwordSet: false" in config response
**Problem:** `.env` file not found or not configured
**Solution:**
1. Ensure `.env` file exists in project root
2. Check file contains all required variables
3. Restart server after changes

### Issue 2: "Invalid login" error
**Problem:** Wrong credentials
**Solution:**
1. Verify `EMAIL_USER` is your full GoDaddy email address
2. Check `EMAIL_PASSWORD` is correct
3. Ensure no extra spaces in `.env` file

### Issue 3: "Connection timeout" error
**Problem:** Port 465 not working
**Solution:** Update `.env` file:
```env
EMAIL_PORT=587
EMAIL_SECURE=false
```

### Issue 4: "nodemailer.createTransporter is not a function"
**Problem:** Typo in code (should be `createTransport`)
**Solution:** Fixed in current version - restart server

### Issue 5: Emails not arriving
**Possible Causes:**
- Check spam/junk folder
- Verify recipient email address is correct
- Wait 1-2 minutes for delivery
- Check GoDaddy email account settings

## 🔧 Configuration Options

### Alternative SMTP Settings
If default settings don't work, try these in your `.env`:

**Option 1 (Port 587):**
```env
EMAIL_PORT=587
EMAIL_SECURE=false
```

**Option 2 (Port 25):**
```env
EMAIL_PORT=25
EMAIL_SECURE=false
```

## 📊 Success Criteria Checklist

Your setup is working correctly if:
- ✅ Server starts without errors
- ✅ `/health` endpoint returns 200
- ✅ `/api/email/config` shows `passwordSet: true`
- ✅ `/api/email/test-connection` returns success
- ✅ Email sending returns success with messageId
- ✅ You receive emails in your inbox
- ✅ HTML emails display correctly with formatting

## 🎯 Next Steps

Once testing is complete:
1. **Integrate into your main project** - Copy the email functionality
2. **Customize templates** - Modify `templates/testEmailTemplate.js`
3. **Add more endpoints** - Extend the API as needed
4. **Deploy to production** - Use environment variables for credentials

## 📝 API Reference

### All Endpoints (Base URL: `http://localhost:5000`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Server information |
| GET | `/health` | Health check |
| GET | `/api/email/config` | Email configuration |
| GET | `/api/email/test-connection` | Test SMTP connection |
| POST | `/api/email/send-test` | Send HTML email |
| POST | `/api/email/send-simple` | Send plain text email |

### Response Format
All API responses follow this format:
```json
{
  "success": true/false,
  "message": "Description of result",
  "data": { /* response data */ },
  "timestamp": "ISO timestamp"
}
```

## 🛠️ Development Commands

```bash
# Start development server (with auto-restart)
npm run dev

# Start production server
npm start

# Install new dependencies
npm install package-name

# Check for updates
npm outdated
```

---

**🎉 Congratulations!** Your GoDaddy email integration is now ready for production use!
