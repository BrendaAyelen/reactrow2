// const products = [
//   // 🔹 Hombre
//   {
//     id: 1,
//     name: "Campera de cuero hombre",
//     description: "Campera de cuero resistente al viento y a la abrasión, ideal para rutas largas.",
//     category: "hombre",
//     img: "https://images.unsplash.com/photo-1617196039897-0b5e5f6b9c84", 
//   },
//   {
//     id: 2,
//     name: "Guantes racing hombre",
//     description: "Guantes de protección con refuerzo en nudillos y palma antideslizante.",
//     category: "hombre",
//     img: "https://images.unsplash.com/photo-1603712725038-1f39d47fb8a5",
//   },

//   // 🔹 Mujer
//   {
//     id: 3,
//     name: "Campera textil mujer",
//     description: "Campera liviana impermeable con protecciones desmontables en hombros y codos.",
//     category: "mujer",
//     img: "https://images.unsplash.com/photo-1595433707802-94c6f83f0a9d",
//   },
//   {
//     id: 4,
//     name: "Botas touring mujer",
//     description: "Botas altas con suela antideslizante y refuerzos para máxima seguridad.",
//     category: "mujer",
//     img: "https://images.unsplash.com/photo-1607346256330-dee7ef2d26a9",
//   },

//   // 🔹 Sale
//   {
//     id: 5,
//     name: "Casco integral en oferta",
//     description: "Casco integral con certificación DOT y ventilación avanzada. ¡50% off!",
//     category: "sale",
//     img: "https://images.unsplash.com/photo-1595433562696-f1f2d5b7d3d1",
//   },
//   {
//     id: 6,
//     name: "Chaleco reflectivo",
//     description: "Chaleco de alta visibilidad ideal para conducción nocturna. Precio promocional.",
//     category: "sale",
//     img: "https://images.unsplash.com/photo-1588516919403-5bcbf6c0f62b",
//   },
// ];

// export default products;

// src/services/getProducts.js
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase/firebaseConfig";
export const getProductos = async () => {
  const productsCollection = collection(db, "items");
  const snapshot = await getDocs(productsCollection);
  const products = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data(),
  }));
  return products;
};

