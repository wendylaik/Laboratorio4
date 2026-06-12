// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBeGMnMLalK5SI96MZ6njOl1zBy52tshOM",
  authDomain: "appfruit-27e41.firebaseapp.com",
  projectId: "appfruit-27e41",
  storageBucket: "appfruit-27e41.firebasestorage.app",
  messagingSenderId: "53976105802",
  appId: "1:53976105802:web:b405b635d116a65e7ef7b3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);