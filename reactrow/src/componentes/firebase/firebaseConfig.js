// import { initializeApp } from "firebase/app";
// import { getFirestore } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyAmha0VyOL9Uy3_y6kUmLBufKOfdyd_jQQ",
//   authDomain: "react-ecommerce1-93271.firebaseapp.com",
//   projectId: "react-ecommerce1-93271",
//   storageBucket: "react-ecommerce1-93271.firebasestorage.app",
//   messagingSenderId: "1023656113661",
//   appId: "1:1023656113661:web:8af0ea76863a8b11929594"
// };

// initializeApp(firebaseConfig); 

// export const db = getFirestore();

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAmha0VyOL9Uy3_y6kUmLBufKOfdyd_jQQ",
  authDomain: "react-ecommerce1-93271.firebaseapp.com",
  projectId: "react-ecommerce1-93271",
  storageBucket: "react-ecommerce1-93271.firebasestorage.app",
  messagingSenderId: "1023656113661",
  appId: "1:1023656113661:web:8af0ea76863a8b11929594"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos para usar en otros archivos
export const db = getFirestore(app);
