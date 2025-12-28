import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyAW8kgXBMtNrH1kThXIN6mOX0iHGtS6L0o",
    authDomain: "mydiary-adc99.firebaseapp.com",
    projectId: "mydiary-adc99",
    storageBucket: "mydiary-adc99.appspot.com",
    messagingSenderId: "451834417927",
    appId: "1:451834417927:web:10c3566764a085e72ceba2",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const storage = getStorage(app);

export const db = getFirestore(app);
