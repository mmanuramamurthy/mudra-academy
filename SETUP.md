# Mudra Academy — Setup Guide

## Quick Start
```bash
cd mudra-academy
npm start        # opens http://localhost:3000
```

---

## Step 1 — Firebase Setup (Required for forms & admin)

1. Go to https://console.firebase.google.com
2. Create a project named `mudra-academy`
3. Enable **Firestore Database** (start in test mode initially)
4. Enable **Authentication** → Email/Password
5. Copy your config into `src/firebase/config.js`

### Create admin user
In Firebase Console → Authentication → Add User:
- Email: `admin@mudraacademy.com`
- Password: (your choice)

### Firestore security rules (paste in Firebase Console):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /registrations/{doc} {
      allow read, write: if request.auth != null;
      allow create: if true;   // anyone can register
    }
  }
}
```

---

## Step 2 — WhatsApp Number

Edit `src/utils/whatsapp.js`:
```js
export const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // Your 10-digit number with country code
```

---

## Step 3 — Deploy (Free on Vercel)

```bash
npm run build
npx vercel --prod
```

Or connect your GitHub repo to Vercel for auto-deploy.

---

## Features Built

| Feature | Status |
|---|---|
| Home page with hero + courses | ✅ |
| Course detail pages | ✅ |
| "Register via WhatsApp" buttons (all pages) | ✅ |
| "Book Free Demo" buttons | ✅ |
| "Talk to Counselor" button | ✅ |
| Multi-step registration form (4 steps) | ✅ |
| Form validation | ✅ |
| Firebase Firestore storage | ✅ |
| WhatsApp auto-open after submission | ✅ |
| Success page with animation | ✅ |
| Admin dashboard | ✅ |
| Admin login (Firebase Auth) | ✅ |
| Lead status management | ✅ |
| Search & filter registrations | ✅ |
| CSV export | ✅ |
| WhatsApp broadcast from admin | ✅ |
| Floating WhatsApp widget | ✅ |
| Mobile-responsive design | ✅ |
| Course filtering | ✅ |

---

## WhatsApp Business API (Optional Advanced)

For automated reminders and confirmations, integrate **Twilio WhatsApp API**:

1. Sign up at twilio.com
2. Add a serverless function (Firebase Functions or Vercel Edge):

```js
// api/send-whatsapp.js
const twilio = require('twilio');
const client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);

export default async function handler(req, res) {
  const { to, message } = req.body;
  await client.messages.create({
    from: 'whatsapp:+14155238886',
    to: `whatsapp:+91${to}`,
    body: message,
  });
  res.json({ success: true });
}
```

3. Call this API on form submission to send automated confirmations.
