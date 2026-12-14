import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Web config for the riya-portfolio-analytics Firebase project. These values
// are public by design; access is controlled by firestore.rules.
const firebaseConfig = {
  apiKey: 'AIzaSyDFGIKKUKt1swYQHOsTmF3EzjGdm9Wc9eU',
  authDomain: 'riya-portfolio-analytics.firebaseapp.com',
  projectId: 'riya-portfolio-analytics',
  storageBucket: 'riya-portfolio-analytics.firebasestorage.app',
  messagingSenderId: '789939322935',
  appId: '1:789939322935:web:13c1a0403801536a77bfb2',
  measurementId: 'G-JMC0VDVED8',
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const FIREBASE_API_KEY = firebaseConfig.apiKey;
export const FIREBASE_PROJECT_ID = firebaseConfig.projectId;

export { trackEvent, trackFormSubmission } from './insights';
