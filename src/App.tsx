import React from "react";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Home from "./components/Home/Home";
import Login from "./components/Login/Login";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";
import NotFound from "./components/NotFound/NotFound";
import Placeholder from "./components/Placeholder/Placeholder";
import "./App.css";

function App() {
  return (
    <AuthProvider>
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
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<ProtectedRoute><Placeholder title="Cart" /></ProtectedRoute>} />
          <Route path="/checkout" element={<ProtectedRoute><Placeholder title="Checkout" /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
