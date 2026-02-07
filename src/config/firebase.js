// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAR7VnQtlWVFGh_LJ8ndjGAbjCy1b4At9s",
  authDomain: "quickaa-182df.firebaseapp.com",
  projectId: "quickaa-182df",
  storageBucket: "quickaa-182df.firebasestorage.app",
  messagingSenderId: "123061006889",
  appId: "1:123061006889:web:8a38456d43a33f1b8ca238",
  measurementId: "G-RCBZXCQNMR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, db, storage, analytics };