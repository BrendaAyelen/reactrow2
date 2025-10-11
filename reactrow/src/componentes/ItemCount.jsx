import { useState } from "react";

function ItemCount({stock, initial= 1, onAdd }) {
  const [count, setCount] = useState(initial);

  const mas = ( ) => {
    if 
    (count < stock) setCount(count + 1);
  };

  const menos = () => {
    if  
    (count > 1) setCount(count - 1);
  };

  return (
    <div>
      <button onClick={menos}>-</button>
       <span>{count}</span>
      <button onClick={mas}>+</button>
       <br />
      <button onClick={() => onAdd(count)}>agregar al carrito</button>
    </div>
  );
}

export default ItemCount;
