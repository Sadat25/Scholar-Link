import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDQDkSaGLydYbKlScvb5Sbq_IGc93LkcDI",
  authDomain: "krishilink-a6a00.firebaseapp.com",
  projectId: "krishilink-a6a00",
  storageBucket: "krishilink-a6a00.firebasestorage.app",
  messagingSenderId: "966984004076",
  appId: "1:966984004076:web:e734a1c179f4f0e3b1d0c9",
  measurementId: "G-HGBDCCSEYZ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
