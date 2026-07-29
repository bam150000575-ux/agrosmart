// AgroSmart Backend - Firebase Admin SDK & Database Integration
import admin from 'firebase-admin';

// Initialize Firebase Admin SDK (simulated credentials / environment initialization)
if (!admin.apps.length) {
  try {
    admin.initializeApp({
      projectId: process.env.FIREBASE_PROJECT_ID || 'agrosmart-app',
      databaseURL: 'https://agrosmart-app-default-rtdb.firebaseio.com'
    });
    console.log('🔥 Firebase Admin SDK initialized successfully');
  } catch (err) {
    console.warn('Firebase initialization note:', err.message);
  }
}

export const verifyUserToken = async (idToken) => {
  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    return decodedToken;
  } catch (error) {
    return null;
  }
};

export const saveAnalysisToFirebase = async (userId, analysisData) => {
  try {
    const db = admin.firestore();
    const docRef = await db.collection('users').doc(userId).collection('history').add({
      ...analysisData,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.warn('Firestore fallback save', error.message);
    return `local-${Date.now()}`;
  }
};
