export const firestoreRules = `
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /otp_temp/{phone} {
      allow read, write: if request.auth != null;
    }

    match /auth_logs/{logId} {
      allow read: if request.auth != null;
      allow write: if false;
    }
  }
}
`
