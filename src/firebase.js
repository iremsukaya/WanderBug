// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCsTQVlSKZG4p6VMHYRd6dqU9snko34ySI",
  authDomain: "mis2006-web.firebaseapp.com",
  projectId: "mis2006-web",
  storageBucket: "mis2006-web.firebasestorage.app",
  messagingSenderId: "48322903670",
  appId: "1:48322903670:web:7a8b59355d821556512957",
  measurementId: "G-63C2BKERGK"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

export const auth = getAuth(app);
export const db = getFirestore(app);

