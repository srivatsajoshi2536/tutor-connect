# TutorConnect - Student-Tutor Mediator App

A React Native application built with Expo that connects students with tutors. Students can search for tutors based on subjects and education level, while tutors can create profiles showcasing their expertise.

## Features

### For Students:
- Create profile with class/education level and subjects
- Browse and search tutors by subject
- View detailed tutor profiles
- Contact tutors via phone, email, or WhatsApp
- Filter tutors by subject

### For Tutors:
- Create comprehensive profile with qualifications
- List subjects they teach
- Add experience, hourly rate, and bio
- Get discovered by students searching for their expertise

## Tech Stack

- **React Native** with **Expo** (~51.0.0)
- **Firebase** (Authentication & Firestore) - Free tier
- **React Navigation** (Native Stack & Bottom Tabs)
- **React Native Paper** (UI Components)
- **Expo Linear Gradient** (Beautiful gradients)

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase account (free tier)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project (or use existing)
3. Enable **Authentication**:
   - Go to Authentication > Sign-in method
   - Enable **Email/Password** provider
4. Create **Firestore Database**:
   - Go to Firestore Database
   - Create database in **Test mode** (for development)
   - Choose a location
5. Get your Firebase config:
   - Go to Project Settings > General
   - Scroll down to "Your apps"
   - Click on Web icon (</>) to add a web app
   - Copy the `firebaseConfig` object

6. Update `src/config/firebase.js`:
   ```javascript
   const firebaseConfig = {
     apiKey: "YOUR_API_KEY",
     authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
     projectId: "YOUR_PROJECT_ID",
     storageBucket: "YOUR_PROJECT_ID.appspot.com",
     messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
     appId: "YOUR_APP_ID"
   };
   ```

### 3. Firestore Security Rules (Development)

For development, you can use these rules (update later for production):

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

### 4. Run the App

```bash
# Start Expo development server
npm start

# Or run on specific platform
npm run android  # For Android
npm run ios      # For iOS
npm run web      # For Web
```

### 5. Test on Device

- Install **Expo Go** app on your phone
- Scan the QR code from the terminal
- Or use Android/iOS emulator

## Project Structure

```
├── App.js                 # Main app entry point
├── src/
│   ├── config/
│   │   └── firebase.js    # Firebase configuration
│   ├── context/
│   │   └── AuthContext.js # Authentication context
│   ├── navigation/
│   │   ├── AuthNavigator.js
│   │   └── MainNavigator.js
│   ├── screens/
│   │   ├── auth/          # Login, Signup, Role Selection
│   │   ├── student/       # Student screens
│   │   └── tutor/         # Tutor screens
│   └── theme/
│       └── theme.js       # App theme and colors
├── assets/                # Images and icons
└── package.json
```

## Firebase Free Tier Limits

The app uses Firebase's free tier (Spark plan) which includes:
- **Authentication**: Unlimited
- **Firestore**: 
  - 1 GB storage
  - 50K reads/day
  - 20K writes/day
  - 20K deletes/day

This is sufficient for a final year project and small-scale usage.

## Features Implemented

✅ User Authentication (Email/Password)
✅ Role Selection (Student/Tutor)
✅ Student Profile Management
✅ Tutor Profile Management
✅ Browse & Search Tutors
✅ Filter by Subject
✅ View Tutor Details
✅ Contact Information Display
✅ WhatsApp Integration
✅ Beautiful Modern UI
✅ Responsive Design

## Future Enhancements (Optional)

- In-app messaging
- Rating and reviews system
- Booking/scheduling system
- Payment integration
- Push notifications
- Profile pictures upload
- Video call integration

## Troubleshooting

### Firebase Connection Issues
- Verify your Firebase config is correct
- Check if Firestore is enabled
- Ensure Authentication is set up

### Expo Issues
- Clear cache: `expo start -c`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### Navigation Issues
- Ensure all screen components are properly imported
- Check navigation structure in MainNavigator.js

## License

This project is created for educational purposes (Final Year CS Project).

## Support

For issues or questions, please check:
- [Expo Documentation](https://docs.expo.dev/)
- [Firebase Documentation](https://firebase.google.com/docs)
- [React Navigation](https://reactnavigation.org/)

---

**Note**: Remember to update Firebase security rules before deploying to production!

