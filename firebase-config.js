import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore.js";

const firebaseConfig = {
 apiKey: "AIzaSyDTY5YkphQAJ8KC4RluEfj6yhieh5YwaPM",
  authDomain: "input-nilai-mahasiswa-6edb0.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-6edb0",
  storageBucket: "input-nilai-mahasiswa-6edb0.firebasestorage.app",
  messagingSenderId: "143492206585",
  appId: "1:143492206585:web:1306d42cc77fb40a723728",
  measurementId: "G-D3PV6KL988"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
