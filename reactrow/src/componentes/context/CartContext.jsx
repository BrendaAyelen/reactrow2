import { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Agregar producto al carrito
  const addToCart = (item, quantity) => {
    const itemExistente = cart.find((prod) => prod.id === item.id);

    if (itemExistente) {
      // Si ya existe, actualiza cantidad
      setCart(
        cart.map((prod) =>
          prod.id === item.id
            ? { ...prod, quantity: prod.quantity + quantity }
            : prod
        )
      );
    } else {
      setCart([...cart, { ...item, quantity }]);
    }
  };

  // Vaciar carrito
  const clearCart = () => setCart([]);

  // Eliminar producto
  const removeItem = (id) =>
    setCart(cart.filter((prod) => prod.id !== id));

  // Calcular total
  const totalPrice = () =>
    cart.reduce((acc, prod) => acc + prod.price * prod.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, clearCart, removeItem, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

