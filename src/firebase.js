import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBwG4kI-UjVCw45i9-CGWzEdJNAZNlauuE",
  authDomain: "shoptoo-a4b95.firebaseapp.com",
  projectId: "shoptoo-a4b95",
  storageBucket: "shoptoo-a4b95.firebasestorage.app",
  messagingSenderId: "938263004080",
  appId: "1:938263004080:web:20d84bc7ef37eeb4094c75",
  measurementId: "G-0MEQQN0JVL"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
