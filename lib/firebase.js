// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD_3bnkqLFwa-ezGQmC1IfJoVo-NWtasKs",
  authDomain: "arvolution-e509e.firebaseapp.com",
  projectId: "arvolution-e509e",
  storageBucket: "arvolution-e509e.firebasestorage.app",
  messagingSenderId: "87654864105",
  appId: "1:87654864105:web:74fed1590a75f66eb68c78",
  measurementId: "G-6Q852MVGDH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Google Auth Provider
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({
  prompt: 'select_account'
});

// Initialize Analytics (only in browser)
let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };
export default app;
