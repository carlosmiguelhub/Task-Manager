// Import the functions you need from the SDKs you need
import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";   // ✅ Import Firebase core
import { getAuth } from "firebase/auth";        // ✅ Import Authentication
import { getFirestore } from "firebase/firestore"; // ✅ Import Firestore Database

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBoNN6WrO5u4n-buR4L-wN8zCwNdR9tAuE",
  authDomain: "taskmaster-c5582.firebaseapp.com",
  projectId: "taskmaster-c5582",
  storageBucket: "taskmaster-c5582.firebasestorage.app",
  messagingSenderId: "722297220869",
  appId: "1:722297220869:web:cce24988a63d247fa0d16c",
  measurementId: "G-8NLJ7MFKEP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);