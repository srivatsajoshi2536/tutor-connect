# Demo Mode Guide

## Overview

The app now includes a **Demo/Preview Mode** that allows you to test all features without setting up Firebase! This is perfect for development and testing.

## How to Use Demo Mode

### Current Status
Demo mode is **ENABLED** by default. You can test all features immediately!

### To Test as a Student:

1. **Sign Up or Login**
   - Enter any email and password (e.g., `student@test.com` / `password123`)
   - Click "Sign Up" or "Sign In"
   - Select **"Student"** role

2. **Complete Your Profile**
   - Go to Profile tab
   - Add your class, subjects, education details
   - Save changes

3. **Browse Tutors**
   - Go to "Browse" tab
   - See 5 mock tutors with different subjects
   - Search and filter by subject
   - Click on any tutor to see details

4. **Contact Tutors**
   - View tutor contact information
   - Test phone, email, and WhatsApp buttons
   - (Note: In demo mode, these won't actually call/send, but UI works)

### To Test as a Tutor:

1. **Sign Up or Login**
   - Use different email (e.g., `tutor@test.com` / `password123`)
   - Select **"Tutor"** role

2. **Complete Your Profile**
   - Add qualifications, experience, subjects
   - Set hourly rate, bio, contact info
   - Save changes

3. **View Your Profile**
   - See your profile status
   - Check subjects you teach
   - View profile information

## Mock Data

The app includes 5 pre-loaded mock tutors:
- Dr. Sarah Tutor (Math, Physics, CS)
- Prof. Michael Chen (Chemistry, Biology)
- Ms. Emily Johnson (English, History)
- Dr. Robert Williams (CS, Math)
- Ms. Lisa Anderson (Biology, Chemistry)

## Switching to Real Firebase

When you're ready to use real Firebase:

1. Open `src/config/demoMode.js`
2. Change `DEMO_MODE` to `false`:
   ```javascript
   export const DEMO_MODE = false;
   ```

3. Configure Firebase in `src/config/firebase.js` with your credentials

4. Restart the app

## Features Available in Demo Mode

✅ User Authentication (mock)
✅ Role Selection (Student/Tutor)
✅ Student Profile Management
✅ Tutor Profile Management
✅ Browse & Search Tutors
✅ Filter by Subject
✅ View Tutor Details
✅ Contact Information Display
✅ All UI/UX features

## Notes

- Profile changes are saved locally (in app state) only
- Sign out and sign in again to reset to default mock data
- All features work exactly like they will with Firebase
- Perfect for UI/UX testing and demos

Enjoy testing! 🚀

