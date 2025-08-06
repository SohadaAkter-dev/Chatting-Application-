import { initializeApp } from "firebase/app"; 
import { GoogleAuthProvider, getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyDRqdEBgM8VksLO5Cp7ZEWfO9POMYMUVPE",
  authDomain: "texttwist-fb57c.firebaseapp.com",
  projectId: "texttwist-fb57c",
  storageBucket: "texttwist-fb57c.appspot.com",
  messagingSenderId: "620395974728",
  appId: "1:620395974728:web:877658532071aa80e3c87d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);  
export default firebaseConfig