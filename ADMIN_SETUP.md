# WasteMaster Admin Setup Guide

## Overview
The WasteMaster admin system requires users to be authenticated with Firebase and added to a special `admins` collection in Firestore.

## How Admin Authentication Works

1. **User Authentication**: Admin users must first have a valid Firebase user account
2. **Admin Collection Check**: The system checks if the user exists in the `admins` Firestore collection
3. **Access Control**: Only users in the `admins` collection can access the admin dashboard

## Setup Steps

### Option 1: Use the Setup Page (Recommended)
1. Open `setup-admin.html` in your browser
2. Follow the step-by-step instructions to create admin users
3. The setup page will automatically create the necessary Firestore documents

### Option 2: Manual Setup

#### Step 1: Create a User Account
First, create a regular user account through the main app or Firebase console:
- Email: `admin@yourdomain.com`
- Password: `your-secure-password`

#### Step 2: Add User to Admins Collection
In your Firebase console, go to Firestore and create a document in the `admins` collection:

```json
{
  "userId": "USER_UID_FROM_STEP_1",
  "email": "admin@yourdomain.com",
  "role": "admin",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "permissions": [
    "read_requests",
    "update_requests", 
    "view_analytics"
  ]
}
```

**Important**: Replace `USER_UID_FROM_STEP_1` with the actual UID from the user account created in Step 1.

## Admin Login Credentials

Once setup is complete, use these credentials to log into `/admin/`:

- **Email**: The email you used to create the admin user
- **Password**: The password you set for the admin user

## Admin Dashboard Features

The admin dashboard provides:
- View all pickup requests
- Update request statuses (pending → scheduled → completed)
- Filter requests by status
- Search requests by user, address, or type
- Real-time analytics and notifications

## Security Notes

- Admin access is controlled by Firestore security rules
- Only users in the `admins` collection can access admin features
- Regular users cannot access admin functions even if they know the admin credentials
- Consider implementing additional security measures for production use

## Troubleshooting

### "Access denied: User is not an admin"
- Ensure the user exists in the `admins` collection
- Check that the `userId` field matches exactly
- Verify the user is properly authenticated

### "Login failed"
- Check if the user account exists
- Verify email/password combination
- Ensure Firebase authentication is working

### "Permission denied" errors
- Check Firestore security rules
- Verify the `admins` collection exists
- Ensure proper read/write permissions

## Firestore Security Rules Example

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Admin users can read/write all requests
    match /requests/{document} {
      allow read, write: if request.auth != null && 
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }
    
    // Only admins can read the admins collection
    match /admins/{document} {
      allow read, write: if request.auth != null && 
        exists(/databases/$(database)/documents/admins/$(request.auth.uid));
    }
    
    // Users can only read/write their own requests
    match /requests/{document} {
      allow read, write: if request.auth != null && 
        resource.data.userId == request.auth.uid;
    }
  }
}
```

## Quick Test

To quickly test if admin access is working:

1. Open `test-firebase.html` in your browser
2. Sign in with your admin credentials
3. Use the "Test Admin Access" button to verify admin status
4. If successful, you should see "Admin access confirmed!"

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify Firebase configuration in `js/firebase-config.js`
3. Ensure all required Firebase services are enabled
4. Check Firestore security rules and permissions
