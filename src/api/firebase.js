// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getauth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAUZcXDMfjrqUIz53Iafi5hr6qE8dt1UIQ",
  authDomain: "task-master-pro-1.firebaseapp.com",
  projectId: "task-master-pro-1",
  storageBucket: "task-master-pro-1.firebasestorage.app",
  messagingSenderId: "738924853315",
  appId: "1:738924853315:web:811d802941c014feb5bcf6",
  measurementId: "G-P6PEFQJ01R",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getauth(app);
export const db = getFirestore(app);
const analytics = getAnalytics(app);
