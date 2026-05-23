// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCVLrWsJB05XlF5BaOfrXeHhsLA48FCG4E",
  authDomain: "my-todo-app-d7b02.firebaseapp.com",
  projectId: "my-todo-app-d7b02",
  storageBucket: "my-todo-app-d7b02.firebasestorage.app",
  messagingSenderId: "722989496189",
  appId: "1:722989496189:web:7521f6dfdf520ba39fbe14",
  measurementId: "G-LLMWNYKXDR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default firebaseConfig