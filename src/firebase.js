// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZqpt-t41pm9gHmrFA2jOQb7gwrrgXb1Y",
  authDomain: "restaurentmanagement-73d03.firebaseapp.com",
  databaseURL: "https://restaurentmanagement-73d03-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "restaurentmanagement-73d03",
  storageBucket: "restaurentmanagement-73d03.firebasestorage.app",
  messagingSenderId: "872894042983",
  appId: "1:872894042983:web:c7f691c221e23c0d5f95c2",
  measurementId: "G-LZN6B3DX5H"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);