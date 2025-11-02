# Firebase Setup Guide - Fixing 400 Bad Request Errors

If you're experiencing 400 Bad Request errors when submitting contact forms or project queries, follow these steps:

## Step 1: Verify/Create Firestore Database

**Important**: Even if you can see the Rules tab, you need to verify the database is actually created.

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **mynewportfolio-7fccb**
3. In the left sidebar, click on **"Firestore Database"**
4. **Check the "Data" tab**:
   - If you see an empty database with a message "No documents yet" → Database is created ✅
   - If you see "Add database" button or "Create database" → **Click it and follow steps below**:
   
5. **If creating the database**:
   - Choose **"Start in test mode"** (for development) or **"Start in production mode"** (requires setting up security rules)
   - **IMPORTANT**: Select a location for your database (e.g., `us-central1`, `europe-west`, etc. - choose the closest to your users)
   - Click **"Enable"** and wait for the database to initialize (this can take a minute)
   
6. **Verify creation**: Go to the "Data" tab - you should see an empty database, NOT an "Add database" button

## Step 2: Set Up Firestore Security Rules

After enabling Firestore, you need to configure security rules to allow writes:

1. In Firebase Console, go to **Firestore Database** → **Rules** tab
2. Replace the default rules with one of the following:

### Option A: Test Mode (Development Only - NOT for Production)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### Option B: Production Mode (Recommended)
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow reads and writes to contactSubmissions collection
    match /contactSubmissions/{documentId} {
      allow read, write: if true;
    }
    
    // Deny all other access
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Click **"Publish"** to save the rules

## Step 3: Verify Firebase Configuration

Make sure your Firebase configuration in `src/lib/firebase.ts` matches your Firebase project:
- Project ID: `mynewportfolio-7fccb`
- API Key: `AIzaSyB0l_0YFzQb9OAnP1QaDcXRhkOB3DHBwto`

## Step 4: Test the Connection

After completing the above steps:
1. Refresh your application
2. Try submitting a contact form again
3. Check the browser console for any remaining errors

## Common Issues and Solutions

### Issue: "Permission denied"
- **Solution**: Check Firestore security rules and ensure they allow writes to `contactSubmissions` collection

### Issue: "Firestore database not initialized"
- **Solution**: Make sure you've completed Step 1 and enabled Firestore Database

### Issue: "Invalid request" or 400 errors
- **Solution**: 
  1. **Most Important**: Go to Firestore Database → "Data" tab. If you see "Add database" button, the database is NOT created yet - click it!
  2. Verify your Firebase project is active in Firebase Console
  3. Check that Firestore Database is created (not just rules configured)
  4. Ensure you selected a database location when creating it
  5. Check that your Firebase config matches the project
  6. Try clearing browser cache and hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

### Issue: Still getting errors after setup
- **Solution**: 
  1. Clear browser cache and reload
  2. Check Firebase Console → Firestore Database → Data tab to see if collections exist
  3. Verify your internet connection is stable
  4. Check if your Firebase project has any billing/quota issues

## ⚠️ CRITICAL: Check the Data Tab

**The most common cause of 400 errors**: Rules can be set without a database existing.

**To verify your database is created:**
1. In Firebase Console, go to **Firestore Database**
2. Click on the **"Data"** tab (next to Rules)
3. **If you see:**
   - ✅ "No documents yet" or an empty table → Database exists, rules are the issue
   - ❌ "Add database" button → **Database is NOT created** - Click this button now!
   
4. **If you see "Add database":**
   - Click it
   - Choose location (e.g., `us-central1`)
   - Choose "Start in test mode" or use your existing rules
   - Wait for initialization (1-2 minutes)
   - Go back to Data tab - you should see empty database, not "Add database"

## Verification Checklist

- [ ] **Firestore Database → Data tab shows empty database (NOT "Add database" button)**
- [ ] Firestore Database is created with a location selected
- [ ] Security rules are published and allow writes
- [ ] Firebase configuration matches the project
- [ ] Browser console shows no 400 errors
- [ ] Contact form submissions appear in Firestore Console → Data tab

## Need Help?

If issues persist:
1. Check the browser console for specific error messages
2. Verify the Firebase project is active and has no restrictions
3. Ensure you're using the correct Firebase project credentials

