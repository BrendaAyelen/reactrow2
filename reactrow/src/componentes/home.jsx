// import products from "./producto"

// function home() {
//     return (
//          <div>
//            <h1>Bienvenido a mi mini e-commerce!</h1>
//            { <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reprehenderit consectetur ea aspernatur dolorem illum voluptatum nemo, nisi numquam enim aut quod quam cumque quibusdam minus praesentium modi. Alias, unde eligendi!</p>
//            }</div>
        
//     )       
    
// }

// export default home

// 
import { useEffect, useState } from "react";
import { getProductos } from "./producto";
import { CartContext } from "./context/cartContext";
import ItemCount from "./itemCount";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductos()
      .then((data) => setProducts(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2>Cargando...</h2>;

  if (products.length === 0)
    return <h2>No hay productos disponibles!</h2>;

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {products.map((prod) => (
        <div key={prod.id} className="card border p-3 rounded shadow">
          <img src={prod.img} alt={prod.name} width="200" />
          <h2>{prod.name}</h2>
          <p>{prod.description}</p>
          <span>${prod.price}</span>
        </div>
      ))}
    </div>
  );
}

export default Home;
