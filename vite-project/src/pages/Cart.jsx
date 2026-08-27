import {
  Link
} from "react-router-dom";

import CartItem
  from "../compnents/CartItem";

import {
  useShop
} from "../context/ShopContext";

export default function Cart() {

  const {
    cart,
    subtotal,
    shipping,
    total
  } = useShop();

  if (!cart.length) {

    return (

      <section className="section empty page-empty">

        <h1>
          Your cart is empty 🛒
        </h1>

        <p>
          Add some shoes and come back here.
        </p>

        <Link
          className="hero-btn"
          to="/products"
        >
          Start Shopping
        </Link>

      </section>
    );
  }

  return (

    <section className="section">

      <div className="page-title cart-title">

        <span className="eyebrow">
          YOUR BAG
        </span>

        <h1>
          Shopping Cart
        </h1>

        <p>{cart.length} {cart.length === 1 ? "item" : "items"} ready for checkout</p>

      </div>


      <div className="cart-layout">

        <div className="cart-items">

          {cart.map(item => (

            <CartItem
              key={item.key}
              item={item}
            />

          ))}

        </div>


        <aside className="summary">

          <h2>
            Order Summary
          </h2>

          <div>

            <span>
              Subtotal
            </span>

            <b>
              ₹{subtotal.toLocaleString()}
            </b>

          </div>

          <div>

            <span>
              Shipping
            </span>

            <b>
              {shipping
                ? `₹${shipping}`
                : "FREE"}
            </b>

          </div>

          <hr />

          <div className="total">

            <span>
              Total
            </span>

            <b>
              ₹{total.toLocaleString()}
            </b>

          </div>

          <Link
            className="buy-btn block"
            to="/checkout"
          >
            PROCEED TO CHECKOUT
          </Link>

          <p className="secure">
            🔒 Secure frontend checkout
          </p>

        </aside>

      </div>

    </section>
  );
}