// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAujXukyiH4UELJ5vdzxTtqiGmWFwizqDU",
  authDomain: "studymate-57d41.firebaseapp.com",
  projectId: "studymate-57d41",
  storageBucket: "studymate-57d41.firebasestorage.app",
  messagingSenderId: "722368682952",
  appId: "1:722368682952:web:f921ad204a72d5e9297efd"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;