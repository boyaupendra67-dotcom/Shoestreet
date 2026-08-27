import { Routes, Route } from "react-router-dom";

import Navbar from "./compnents/Navbar";
import Footer from "./compnents/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Womens from "./pages/Womens";
import Kids from "./pages/Kids";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Login from "./pages/Login";
import Register from "./pages/Register";
import InfoPage from "./pages/InfoPage";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<InfoPage type="contact" />} />
          <Route path="/shipping" element={<InfoPage type="shipping" />} />
          <Route path="/returns" element={<InfoPage type="returns" />} />
          <Route path="/faq" element={<InfoPage type="faq" />} />

          <Route
            path="/products"
            element={<Products uniqueOnly />}
          />

          <Route
            path="/womens"
            element={<Womens />}
          />

          <Route
            path="/kids"
            element={<Kids />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/checkout"
            element={<Checkout />}
          />

          <Route
            path="/payment"
            element={<Payment />}
          />

          <Route
            path="/success"
            element={<OrderSuccess />}
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;