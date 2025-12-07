# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Firebase Setup

1. **Create Firebase Project**
   - Go to https://console.firebase.google.com/
   - Click "Add project"
   - Follow the setup wizard

2. **Enable Authentication**
   - In Firebase Console, go to "Authentication"
   - Click "Get started"
   - Go to "Sign-in method" tab
   - Enable "Email/Password"

3. **Create Firestore Database**
   - Go to "Firestore Database"
   - Click "Create database"
   - Select "Start in test mode" (for development)
   - Choose a location
   - Click "Enable"

4. **Get Firebase Config**
   - Go to Project Settings (gear icon)
   - Scroll to "Your apps"
   - Click Web icon (</>)
   - Register app (name it "TutorConnect")
   - Copy the `firebaseConfig` object

5. **Update Config File**
   - Open `src/config/firebase.js`
   - Replace the placeholder values with your Firebase config

## Step 3: Run the App

```bash
npm start
```

Then:
- Press `a` for Android emulator
- Press `i` for iOS simulator
- Scan QR code with Expo Go app on your phone

## Step 4: Test the App

1. **Create a Student Account**
   - Sign up with email/password
   - Select "Student" role
   - Complete profile with class and subjects

2. **Create a Tutor Account**
   - Sign out
   - Sign up with different email
   - Select "Tutor" role
   - Complete profile with subjects, qualifications, contact info

3. **Test Features**
   - As student: Browse tutors, search, filter by subject
   - View tutor details
   - Contact tutor (phone, email, WhatsApp)
   - As tutor: Update profile, add subjects

## Troubleshooting

**Firebase errors?**
- Check if config values are correct
- Verify Authentication is enabled
- Verify Firestore is created

**Expo errors?**
- Clear cache: `expo start -c`
- Reinstall: `rm -rf node_modules && npm install`

**Navigation errors?**
- Make sure all screen files exist
- Check import paths

## Firestore Security Rules (Development)

Update in Firebase Console > Firestore > Rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

**Important**: Update these rules for production!

