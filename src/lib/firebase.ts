import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyAEQ6VWlRzandWx1a4maR2uln85AgQTQzA",
  authDomain: "myportfolio-20f6d.firebaseapp.com",
  projectId: "myportfolio-20f6d",
  storageBucket: "myportfolio-20f6d.firebasestorage.app",
  messagingSenderId: "770091405688",
  appId: "1:770091405688:web:e76aaa12d7e5050e93388d",
  measurementId: "G-MMJ6V9D1PH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;
