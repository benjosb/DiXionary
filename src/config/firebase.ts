import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
// import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBbBAt4JINOPmKywz2Kf2Swxb-uzxtL2kg",
  authDomain: "dixionary-55c48.firebaseapp.com",
  projectId: "dixionary-55c48",
  storageBucket: "dixionary-55c48.firebasestorage.app",
  messagingSenderId: "741985086836",
  appId: "1:741985086836:web:cdf9081d75f091c12e1021",
  measurementId: "G-QMTHZY8HB1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore (de database)
export const db = getFirestore(app);

// Analytics kan later (geeft soms errors in Expo Go)
// const analytics = getAnalytics(app);

