import { useState } from "react";
import { Routes, Route } from "react-router";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import FoodDetail from "./pages/FoodDetail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";

function App() {
  const [cart, setCart] = useState([]);

  function addToCart(food) {
    const newCart = [];
    let found = false;

    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];

      if (item.id === food.id) {
        newCart.push({
          ...item,
          qty: item.qty + 1
        });
        found = true;
      } else {
        newCart.push(item);
      }
    }

    if (!found) {
      newCart.push({
        ...food,
        qty: 1
      });
    }

    setCart(newCart);
  }

  function increaseQuantity(id) {
    const newCart = [];

    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];

      if (item.id === id) {
        newCart.push({
          ...item,
          qty: item.qty + 1
        });
      } else {
        newCart.push(item);
      }
    }

    setCart(newCart);
  }

  function decreaseQuantity(id) {
    const newCart = [];

    for (let i = 0; i < cart.length; i++) {
      const item = cart[i];

      if (item.id === id) {
        if (item.qty > 1) {
          newCart.push({
            ...item,
            qty: item.qty - 1
          });
        }
      } else {
        newCart.push(item);
      }
    }

    setCart(newCart);
  }

  function removeItem(id) {
    const newCart = [];

    for (let i = 0; i < cart.length; i++) {
      if (cart[i].id !== id) {
        newCart.push(cart[i]);
      }
    }

    setCart(newCart);
  }

  function clearCart() {
    setCart([]);
  }

  let cartCount = 0;

  for (let i = 0; i < cart.length; i++) {
    cartCount = cartCount + cart[i].qty;
  }

  return (
    <div className="app">
      <Navbar cartCount={cartCount} />

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/menu"
            element={<Menu onAddToCart={addToCart} />}
          />
          <Route
            path="/menu/:id"
            element={<FoodDetail onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <Cart
                cart={cart}
                onIncrease={increaseQuantity}
                onDecrease={decreaseQuantity}
                onRemove={removeItem}
                onClearCart={clearCart}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;