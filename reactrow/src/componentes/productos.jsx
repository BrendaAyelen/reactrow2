
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductos } from "./producto" ;
import { CartContext } from "./context/cartContext";
import ItemCount from "./itemCount";

function Productos() {
  const { categoryId } = useParams();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProductos()
      .then((r) => {
        if (categoryId) {
          setProductos(r.filter((item) => item.category === categoryId));
        } else {
          setProductos(r);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) return <h2>Cargando productos...</h2>;

  if (productos.length === 0)
    return <h2>No hay productos en esta categoría</h2>;

  return (
    <div>
      <h2>{categoryId ? categoryId.toUpperCase() : "Productos"}</h2>
      {productos.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <p><strong>${item.price}</strong></p>
          <img src={item.img} alt={item.name} width="200" />
         <ItemCount
            stock={2} // o prod.stock si lo tenés en Firestore
            initial={1}
            onAdd={(quantity) => handleAdd(prod, quantity)}
          /> 
        </div> 
      ))}
    </div>


  );
}

export default Productos;


