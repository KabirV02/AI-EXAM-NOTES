import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-exam-notes-c7593.firebaseapp.com",
  projectId: "ai-exam-notes-c7593",
  storageBucket: "ai-exam-notes-c7593.firebasestorage.app",
  messagingSenderId: "1010564890725",
  appId: "1:1010564890725:web:d55b7cc9852d5dce72c68c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider};