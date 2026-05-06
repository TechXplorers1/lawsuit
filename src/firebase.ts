import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCO31oBQSQ28koKaXGKCTqiDTyGY7u3zBw",
  authDomain: "lawsuit-8b96e.firebaseapp.com",
  projectId: "lawsuit-8b96e",
  storageBucket: "lawsuit-8b96e.firebasestorage.app",
  messagingSenderId: "1035739364123",
  appId: "1:1035739364123:web:c5d484df74658711d2f1be",
  measurementId: "G-3S73L1689S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export { app, analytics };
