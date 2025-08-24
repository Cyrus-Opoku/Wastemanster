# Firebase Setup - Next Steps

## 🎯 **What You Need to Do Now**

### **Step 1: Get Your Firebase Configuration**

1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select your project** (the one you created during initialization)
3. **Click on the gear icon** (⚙️) next to "Project Overview"
4. **Select "Project settings"**
5. **Scroll down to "Your apps" section**
6. **Click "Add app"** → **Web app** (</>) 
7. **Register your app** with a nickname (e.g., "WasteMaster Web")
8. **Copy the configuration object** that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

### **Step 2: Update Firebase Configuration**

1. **Open** `js/firebase-config.js`
2. **Replace** the placeholder config with your actual Firebase configuration
3. **Save** the file

### **Step 3: Enable Firebase Services**

#### **A. Enable Authentication**
1. In Firebase Console, go to **Authentication** → **Sign-in method**
2. **Enable** "Email/Password"
3. **Enable** "Google" (for Google sign-in)
4. **Add your domain** to authorized domains

#### **B. Enable Firestore Database**
1. Go to **Firestore Database**
2. **Create database** in test mode (for now)
3. **Choose a location** (closest to your users)

#### **C. Enable Storage** (Optional)
1. Go to **Storage**
2. **Get started** with default rules

### **Step 4: Update Your HTML Files**

#### **A. Update Sign Up Page**
Add this to the `<head>` section of `Sign up.html`:

```html
<script type="module" src="./js/firebase-config.js"></script>
<script type="module" src="./js/auth-service.js"></script>
```

#### **B. Update Login Page**
Add this to the `<head>` section of `login.html`:

```html
<script type="module" src="./js/firebase-config.js"></script>
<script type="module" src="./js/auth-service.js"></script>
```

### **Step 5: Replace Validation with Firebase Auth**

#### **A. Update Sign Up Validation**
Replace the `simulateSignUp()` method in `Sign up.html` with:

```javascript
async simulateSignUp() {
    try {
        const userData = {
            firstName: this.fields.firstName.value,
            lastName: this.fields.lastName.value
        };
        
        const result = await authService.signUp(
            this.fields.email.value,
            this.fields.password.value,
            userData
        );
        
        return result;
    } catch (error) {
        throw error;
    }
}
```

#### **B. Update Login Validation**
Replace the `simulateLogin()` method in `login.html` with:

```javascript
async simulateLogin() {
    try {
        const result = await authService.signIn(
            this.fields.email.value,
            this.fields.password.value
        );
        
        return result;
    } catch (error) {
        throw error;
    }
}
```

#### **C. Update Google Sign-in**
Replace the `googleSignIn()` function with:

```javascript
async function googleSignIn() {
    try {
        const result = await authService.signInWithGoogle();
        return result;
    } catch (error) {
        console.error('Google sign-in error:', error);
        alert(error.message);
    }
}
```

### **Step 6: Test Your Setup**

1. **Open your website** in a browser
2. **Try to sign up** with a new email
3. **Try to log in** with the created account
4. **Check Firebase Console** to see if users are created
5. **Check Firestore** to see if user profiles are stored

### **Step 7: Set Up Security Rules**

#### **A. Firestore Security Rules**
Go to **Firestore Database** → **Rules** and update with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can read/write their own data
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Users can read/write their own waste requests
    match /waste-requests/{requestId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
    
    // Users can read/write their own payments
    match /payments/{paymentId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
    
    // Users can read/write their own notifications
    match /notifications/{notificationId} {
      allow read, write: if request.auth != null && 
        request.auth.uid == resource.data.userId;
    }
  }
}
```

### **Step 8: Deploy Your Website**

```bash
firebase deploy
```

## 🚀 **What You'll Have After These Steps**

✅ **Working Authentication System**
- Email/password sign up and login
- Google sign-in integration
- Password reset functionality
- User session management

✅ **Database Integration**
- User profiles stored in Firestore
- Real-time data synchronization
- Secure data access rules

✅ **Production-Ready Infrastructure**
- Scalable cloud database
- Global CDN hosting
- Automatic backups
- Real-time updates

## 🎯 **Next Features to Implement**

1. **Dashboard**: User dashboard with profile and stats
2. **Waste Requests**: Create and manage pickup requests
3. **Payment System**: Integrate payment processing
4. **Admin Panel**: Admin dashboard for managing requests
5. **Notifications**: Real-time status updates
6. **Mobile App**: Progressive Web App features

## 🔧 **Troubleshooting**

### **Common Issues:**

1. **"Firebase not initialized"**
   - Check if firebase-config.js is loaded
   - Verify your configuration object

2. **"Permission denied"**
   - Check Firestore security rules
   - Ensure user is authenticated

3. **"Google sign-in not working"**
   - Add your domain to authorized domains
   - Check if Google provider is enabled

4. **"Module not found"**
   - Ensure all script tags have `type="module"`
   - Check file paths are correct

## 📞 **Need Help?**

- **Firebase Documentation**: https://firebase.google.com/docs
- **Firebase Console**: https://console.firebase.google.com/
- **Stack Overflow**: Search for Firebase-related questions

You're now ready to transform your WasteMaster project into a full-featured, production-ready web application! 🎉 