
import { useContext } from "react";

import { CartContext } from "./context/cartContext";



function Carrito() {
  const {cart,removeItem,clearCart,totalPrice} = useContext(CartContext);

  if (cart.length === 0) {
    return <h2>tu carrito</h2>;
  }
  return (
    <div>

      <h1>Tu carrito</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{ border: "1px solid black", marginBottom: 10, padding: 10 }   }
        >
          <h3>{item.name}</h3>
          <p>Cantidad: {item.quantity}</p>
          <p>Precio: ${item.price}</p>
          <p>Subtotal: ${item.price * item.quantity}</p>
          <button onClick={() => removeItem(item.id)}>Eliminar</button>
        </div>
      ))}
      </div>)}
    
export default Carrito;
