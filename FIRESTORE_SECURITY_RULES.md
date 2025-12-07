# Firestore Security Rules

This document explains the Firestore security rules for the TutorConnect app.

## Overview

The security rules ensure that:
- Users can only access and modify their own data
- Students can browse tutor profiles
- Tutors can view other tutor profiles
- All operations require authentication
- Role changes are prevented

## Rules Structure

### Users Collection (`/users/{userId}`)

#### Read Permissions:
1. **Own Profile**: Users can always read their own profile
2. **Tutor Profiles (Students)**: Students can read tutor profiles for browsing
3. **Tutor Profiles (Tutors)**: Tutors can read other tutor profiles

#### Write Permissions:
1. **Create**: Users can create their own profile during signup
   - Must include: `name`, `email`, `role`, `createdAt`
   - Role must be either `'student'` or `'tutor'`
   - Email must match authenticated user's email

2. **Update**: Users can update their own profile
   - Cannot change their role (role must remain the same)

3. **Delete**: Users can delete their own profile

### Favorites Collection (`/favorites/{favoriteId}`)

If you plan to store favorites in Firestore (currently using AsyncStorage):
- Users can only read/create/delete their own favorites
- Each favorite must be associated with the authenticated user

## How to Apply These Rules

### Method 1: Firebase Console (Recommended)

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **praneet-60296**
3. Navigate to **Firestore Database** > **Rules** tab
4. Copy the contents of `firestore.rules` file
5. Paste into the rules editor
6. Click **Publish**

### Method 2: Firebase CLI

```bash
# Install Firebase CLI if not already installed
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in your project (if not already done)
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

## Testing the Rules

### Test Cases

1. **User can read own profile**: ✅
   - Authenticated user reads `/users/{their-uid}`
   - Should succeed

2. **Student can read tutor profiles**: ✅
   - Student reads `/users/{tutor-uid}` where role is 'tutor'
   - Should succeed

3. **Student cannot read other student profiles**: ✅
   - Student reads `/users/{other-student-uid}`
   - Should fail

4. **User can update own profile**: ✅
   - User updates `/users/{their-uid}`
   - Should succeed

5. **User cannot change role**: ✅
   - User tries to update role in their profile
   - Should fail (role must remain the same)

6. **Unauthenticated access**: ✅
   - Unauthenticated user tries to read any document
   - Should fail

## Development vs Production

### Development Rules (Less Restrictive)

For development/testing, you can use simpler rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      // Allow authenticated users to read any user profile
      allow read: if request.auth != null;
      // Allow users to write only their own profile
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

⚠️ **Warning**: These rules are less secure. Use only for development!

### Production Rules

Use the rules in `firestore.rules` file for production. They provide:
- Better security
- Role-based access control
- Protection against unauthorized access
- Prevention of role changes

## Common Issues

### Issue: "Missing or insufficient permissions"

**Cause**: User trying to access data they don't have permission for.

**Solution**: 
- Check if user is authenticated
- Verify user is trying to access their own data or allowed data
- Check role-based permissions

### Issue: "Role change not allowed"

**Cause**: User trying to change their role in profile update.

**Solution**: 
- Role changes are intentionally prevented for security
- Users must create a new account with different role if needed

### Issue: "Cannot read tutor profiles"

**Cause**: Student might not be properly authenticated or tutor profile doesn't exist.

**Solution**:
- Verify user is authenticated
- Check if target user's role is 'tutor'
- Ensure user's own role is 'student'

## Security Best Practices

1. ✅ **Always authenticate**: All operations require authentication
2. ✅ **Principle of least privilege**: Users can only access what they need
3. ✅ **Validate input**: Rules validate required fields and data types
4. ✅ **Prevent role changes**: Users cannot change their role after signup
5. ✅ **Email verification**: Profile email must match authenticated email
6. ✅ **Default deny**: All unspecified paths are denied by default

## Monitoring

Monitor your Firestore usage in Firebase Console:
- **Firestore** > **Usage** tab
- Check for denied requests
- Monitor read/write operations

## Updates

When updating rules:
1. Test in Firebase Console Rules Playground first
2. Deploy to staging/test environment
3. Monitor for errors
4. Deploy to production

---

**Last Updated**: Based on app structure as of current implementation
**Rules Version**: 2

