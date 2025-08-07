// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "moneni-pirates-fc",
  "appId": "1:414734556061:web:a49a68ca90047ee4eead74",
  "storageBucket": "moneni-pirates-fc.appspot.com",
  "apiKey": "AIzaSyBiQJVk3Bp9Hhp--HFKAWqU8rlSbqBD14U",
  "authDomain": "moneni-pirates-fc.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "414734556061"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
