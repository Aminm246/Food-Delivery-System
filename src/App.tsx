import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Cart from "./components/Cart/Cart";
import Checkout from "./components/Checkout/Checkout";

import Home from "./components/Home/Home";
import NotFound from "./components/NotFound/NotFound";
import Placeholder from "./components/Placeholder/Placeholder";
import { CartProvider } from "./context/CartContext";

import "./App.css";

function App() {
  return (
    <CartProvider>
    <BrowserRouter>
      <div className="App">
        <nav>
          <Link to="/">Home</Link> | <Link to="/restaurants">Restaurants</Link> |{" "}
          <Link to="/cart">Cart</Link> | <Link to="/login">Login</Link>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/restaurants" element={<Placeholder title="Restaurants" />} />
          <Route path="/restaurants/:id" element={<Placeholder title="Restaurant Menu" />} />
          <Route path="/dishes/:id" element={<Placeholder title="Dish Details" />} />
          <Route path="/login" element={<Placeholder title="Login" />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
    </CartProvider>
  );
}

export default App;
