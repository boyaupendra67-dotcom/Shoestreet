import {
  Link
} from "react-router-dom";

import {
  FiCheckCircle
} from "react-icons/fi";

export default function OrderSuccess() {

  const order =
    JSON.parse(
      localStorage.getItem(
        "shoestreet-order"
      ) || "{}"
    );

  return (

    <section className="success section">

      <FiCheckCircle
        className="success-icon"
      />

      <span className="eyebrow">
        ORDER CONFIRMED
      </span>

      <h1>
        Thank You for Shopping!
      </h1>

      <p>
        Your ShoeStreet order
        has been placed successfully.
      </p>


      <div className="order-card">

        <div>

          <span>
            Order ID
          </span>

          <b>
            #{order.order ||
              "SS00000000"}
          </b>

        </div>


        <div>

          <span>
            Payment
          </span>

          <b>
            {(
              order.method ||
              "COD"
            ).toUpperCase()}
          </b>

        </div>


        <div>

          <span>
            Total
          </span>

          <b>
            ₹{(
              order.total || 0
            ).toLocaleString()}
          </b>

        </div>

      </div>

      {order.items?.length > 0 && (
        <div className="confirmed-items">
          {order.items.map(item => (
            <div className="confirmed-item" key={item.name}>
              <img
                src={item.image}
                alt={item.name}
              />
              <div>
                <strong>{item.name}</strong>
                <span>Qty: {item.quantity}</span>
              </div>
            </div>
          ))}
        </div>
      )}


      <Link
        className="hero-btn"
        to="/products"
      >
        CONTINUE SHOPPING
      </Link>

    </section>
  );
}