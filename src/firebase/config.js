// Import the functions you need from the SDKs you need
// import { getAnalytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAYYU0XnOS9KRIkIpwr68ulexKYEBw0nXk",
  authDomain: "quickfix-ai-44c5e.firebaseapp.com",
  projectId: "quickfix-ai-44c5e",
  storageBucket: "quickfix-ai-44c5e.firebasestorage.app",
  messagingSenderId: "1024289063501",
  appId: "1:1024289063501:web:97127226bd9283897a1204",
  measurementId: "G-EXGX6JBNBB",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const db = getFirestore(app);