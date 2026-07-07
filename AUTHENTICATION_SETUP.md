# Admin Dashboard Authentication Setup

## Overview

A secure authentication system has been implemented for the admin dashboard with the following features:

- **Username/Password Login**: Secure credential-based access
- **Session Management**: 30-minute automatic timeout
- **Activity Tracking**: Session resets on user activity
- **Auto-logout**: Automatic logout after inactivity
- **Visual Session Timer**: Real-time countdown display
- **Protected Routes**: Middleware protection for admin pages and APIs

## Features

### 🔐 Secure Login System
- Modern, gradient-styled login page
- Input validation and error handling
- Loading states and user feedback
- Credential verification via API

### ⏱️ Automatic Session Timeout
- **Duration**: 30 minutes (1800 seconds)
- **Activity Tracking**: Monitors mouse, keyboard, scroll, and touch events
- **Auto-reset**: Session timer resets on any user activity
- **Warning**: User receives alert when session expires
- **Auto-redirect**: Automatically redirects to login page after timeout

### 🎯 Real-time Session Display
- Session timer shown in dashboard header
- Updates every 30 seconds
- Color-coded indicator (green background)
- Shows remaining minutes

### 🚪 Logout Functionality
- Manual logout button in header
- Clears authentication tokens
- Redirects to login page
- Styled with gradient red button

## Setup Instructions

### 1. Configure Environment Variables

Create `.env.local` file in project root (or copy from `.env.local.example`):

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deatrans_db

# Admin Authentication
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

**⚠️ IMPORTANT FOR PRODUCTION:**
- Change the default username and password!
- Use strong, unique credentials
- Never commit `.env.local` to version control

### 2. Default Credentials

**Username**: `admin`
**Password**: `admin123`

### 3. Access the Admin Dashboard

1. Navigate to: `http://localhost:3000/admin`
2. You will be redirected to: `http://localhost:3000/admin/login`
3. Enter your credentials
4. Click "Sign In"

## File Structure

```
├── contexts/
│   └── AuthContext.js                    # Authentication context with session management
├── app/
│   ├── admin/
│   │   ├── page.js                       # Protected admin dashboard
│   │   ├── admin.module.css              # Dashboard styles with logout/timer
│   │   └── login/
│   │       ├── page.js                   # Login page component
│   │       └── login.module.css          # Beautiful gradient login styles
│   └── api/
│       └── admin/
│           └── auth/
│               └── login/
│                   └── route.js          # Login API endpoint
├── middleware.js                         # Route protection middleware
├── app/layout.js                         # Updated with AuthProvider
└── .env.local.example                    # Environment template
```

## How It Works

### Authentication Flow

1. **User visits `/admin`**
   - AuthContext checks for stored token
   - If no valid token → redirect to `/admin/login`
   - If valid token → show dashboard

2. **User logs in**
   - Credentials sent to `/api/admin/auth/login`
   - Server validates against environment variables
   - On success: token stored in localStorage
   - Login timestamp recorded
   - Redirect to `/admin`

3. **Session management**
   - AuthContext tracks last activity timestamp
   - Timer checks every 60 seconds for timeout
   - Activity listeners reset timer on interaction
   - After 30 minutes idle → auto-logout with alert

4. **Manual logout**
   - Logout button clears localStorage
   - Redirects to login page

### Session Timeout Details

```javascript
const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes
```

**Activity Events Tracked:**
- Mouse clicks (`mousedown`)
- Keyboard input (`keydown`)
- Page scrolling (`scroll`)
- Touch interactions (`touchstart`)

**Check Interval:**
- Timeout checked every 60 seconds
- Display updated every 30 seconds

### Security Features

1. **Client-side Protection**
   - Token stored in localStorage
   - Auth check on component mount
   - Automatic redirect if unauthorized

2. **API Protection**
   - Middleware checks authorization
   - Returns 401 for unauthorized requests

3. **Token Generation**
   - Uses `crypto.randomBytes(32)` for session tokens
   - Tokens are random and unique per session

## Customization

### Change Session Duration

Edit `contexts/AuthContext.js`:

```javascript
const SESSION_TIMEOUT = 45 * 60 * 1000; // 45 minutes
```

### Change Check Intervals

**Timeout Check Interval** (how often to check if session expired):
```javascript
const checkInterval = setInterval(() => {
  // Check logic
}, 60000); // Check every 60 seconds (1 minute)
```

**Display Update Interval** (how often timer display updates):
```javascript
const interval = setInterval(() => {
  setTimeRemaining(getTimeRemaining());
}, 30000); // Update every 30 seconds
```

### Customize Login Page Styles

Edit `app/admin/login/login.module.css`:
- Change gradient colors
- Modify animation effects
- Adjust sizing and spacing

### Update Admin Credentials

**Option 1: Environment Variables** (Recommended)
```env
ADMIN_USERNAME=yourusername
ADMIN_PASSWORD=yourStrongPassword123!
```

**Option 2: Multiple Users** (Future Enhancement)
Store users in MongoDB with hashed passwords using bcrypt.

## Security Recommendations

### For Production Deployment:

1. **Strong Credentials**
   ```env
   ADMIN_USERNAME=admin_secure_2024
   ADMIN_PASSWORD=Str0ng!P@ssw0rd#2024
   ```

2. **Use HTTPS**
   - Always use HTTPS in production
   - Prevents credential interception

3. **Environment Security**
   - Never commit `.env.local` to git
   - Use secure secret management (AWS Secrets Manager, etc.)
   - Add `.env.local` to `.gitignore`

4. **Rate Limiting**
   Consider adding rate limiting to prevent brute force:
   ```javascript
   // Example: Max 5 login attempts per IP per 15 minutes
   ```

5. **IP Whitelisting** (Optional)
   Restrict admin access to specific IPs:
   ```javascript
   const allowedIPs = ['123.456.789.0'];
   ```

6. **Two-Factor Authentication** (Future Enhancement)
   Add 2FA for additional security layer

7. **Password Hashing** (Future Enhancement)
   Use bcrypt to hash passwords instead of plain text comparison

8. **JWT Tokens** (Future Enhancement)
   Replace simple tokens with JWT for better security:
   ```javascript
   import jwt from 'jsonwebtoken';
   const token = jwt.sign({ username }, process.env.JWT_SECRET);
   ```

## Troubleshooting

### Issue: Session expires too quickly
**Solution**: Increase `SESSION_TIMEOUT` in `AuthContext.js`

### Issue: Can't login with correct credentials
**Check**:
1. Verify `.env.local` exists and has correct values
2. Restart development server after changing .env
3. Check browser console for errors
4. Verify API endpoint is running

### Issue: Redirected to login but already logged in
**Solution**:
1. Clear localStorage: `localStorage.clear()`
2. Clear browser cookies
3. Hard refresh (Ctrl+Shift+R)

### Issue: Timer not updating
**Solution**: Check browser console for errors, ensure AuthContext is properly wrapped

### Issue: "Unauthorized" errors on API calls
**Solution**:
1. Check token exists in localStorage
2. Verify middleware.js is not blocking requests
3. Check API route has proper error handling

## API Endpoints

### POST `/api/admin/auth/login`

**Request:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "token": "abc123...",
  "message": "Login successful"
}
```

**Error Response (401):**
```json
{
  "success": false,
  "error": "Invalid username or password"
}
```

## Testing

### Test Login Flow
1. Navigate to `/admin`
2. Should redirect to `/admin/login`
3. Enter credentials
4. Should redirect to `/admin` on success

### Test Session Timeout
1. Login to dashboard
2. Wait 30 minutes without activity
3. Should see timeout alert
4. Should redirect to login

### Test Logout
1. Login to dashboard
2. Click logout button
3. Should clear session and redirect

### Test Activity Reset
1. Login to dashboard
2. Note timer value
3. Interact with page (click, scroll)
4. Timer should reset after interaction

## Future Enhancements

Potential improvements for the authentication system:

- [ ] Multiple user accounts with database storage
- [ ] Role-based access control (admin, editor, viewer)
- [ ] Two-factor authentication (2FA)
- [ ] Password reset functionality
- [ ] Email verification
- [ ] Login history and audit logs
- [ ] Remember me functionality
- [ ] Session management dashboard
- [ ] IP-based access control
- [ ] CAPTCHA for brute force protection
- [ ] OAuth integration (Google, GitHub, etc.)
- [ ] JWT token implementation
- [ ] Refresh token mechanism
- [ ] Password strength requirements
- [ ] Account lockout after failed attempts

## Support

For issues or questions about authentication:
1. Check browser console for errors
2. Verify environment variables are set
3. Ensure development server is running
4. Check Network tab for API responses

## License

This authentication system is part of the Deatransindo admin dashboard.
