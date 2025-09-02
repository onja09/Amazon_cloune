// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCEksNo_aADPgCPImzgPVqxWYlLpf9cxkE",
  authDomain: "cloune-92c7b.firebaseapp.com",
  projectId: "cloune-92c7b",
  storageBucket: "cloune-92c7b.firebasestorage.app",
  messagingSenderId: "278802154693",
  appId: "1:278802154693:web:fc5f436cad42874f301cac"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export de l'auth pour l’utiliser dans login/register
export const auth = getAuth(app);
export default app;