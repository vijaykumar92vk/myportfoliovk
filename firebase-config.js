// Firebase Configuration
// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBgWNzMAuHyjYIVlL7Xn_QofVE_Jzv1Y-Y",
    authDomain: "my-portfolio-9128f.firebaseapp.com",
    projectId: "my-portfolio-9128f",
    storageBucket: "my-portfolio-9128f.firebasestorage.app",
    messagingSenderId: "634911748904",
    appId: "1:634911748904:web:f98fa9ce19d4980e3e961d",
    measurementId: "G-6SEWEJ62ZB"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore();

console.log("Firebase initialized successfully!");
