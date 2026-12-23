import React from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function Cart() {
  const { items, total, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <main>
        <h1>Cart</h1>
        <p>Your cart is empty.</p>
        <NavLink to="/restaurants">Browse restaurants</NavLink>
      </main>
    );
  }

  return (
    <main>
      <h1>Cart</h1>
      {items.map((item) => (
        <div key={item.id}>
          <h2>{item.name}</h2>
          <p>${item.price.toFixed(2)} each</p>
          <button
            aria-label={`Decrease ${item.name}`}
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
          >
            -
          </button>{" "}
          <span>{item.quantity}</span>{" "}
          <button
            aria-label={`Increase ${item.name}`}
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            +
          </button>{" "}
          <button
            aria-label={`Remove ${item.name}`}
            onClick={() => removeItem(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <p>Total: ${total.toFixed(2)}</p>
      <NavLink to="/checkout">Go to checkout</NavLink>
    </main>
  );
}

export default Cart;