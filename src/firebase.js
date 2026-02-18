import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAXQCQzKX-6UZmp0AwPI7GbQMudH6NUXIg",
  authDomain: "fosterquest-4e951.firebaseapp.com",
  projectId: "fosterquest-4e951",
  storageBucket: "fosterquest-4e951.firebasestorage.app",
  messagingSenderId: "1041272418040",
  appId: "1:1041272418040:web:f5caa864bddaf1b310150d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
