import {
  useState
} from "react";

import {
  useNavigate
} from "react-router-dom";

import {
  useShop
} from "../context/ShopContext";

export default function Checkout() {

  const navigate =
    useNavigate();

  const {
    cart,
    total
  } = useShop();

  const [form, setForm] =
    useState({
      name: "",
      phone: "",
      email: "",
      address: "",
      city: "",
      state: "",
      pin: ""
    });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]:
        e.target.value
    });

  };

  const submitForm = (e) => {

    e.preventDefault();

    if (!cart.length) {

      navigate("/cart");
      return;

    }

    localStorage.setItem(
      "shoestreet-delivery",
      JSON.stringify(form)
    );

    navigate("/payment");
  };

  return (

    <section className="section checkout">

      <div className="page-title">

        <span className="eyebrow">
          STEP 1 OF 2
        </span>

        <h1>
          Delivery Details
        </h1>

      </div>


      <form
        className="checkout-form"
        onSubmit={submitForm}
      >

        <div className="form-grid">

          <div>
            <label>
              Full Name
            </label>

            <input
              required
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </div>


          <div>
            <label>
              Phone
            </label>

            <input
              required
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
            />
          </div>


          <div>
            <label>
              Email
            </label>

            <input
              required
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>


          <div>
            <label>
              City
            </label>

            <input
              required
              name="city"
              value={form.city}
              onChange={handleChange}
            />
          </div>


          <div>
            <label>
              State
            </label>

            <input
              required
              name="state"
              value={form.state}
              onChange={handleChange}
            />
          </div>


          <div>
            <label>
              PIN Code
            </label>

            <input
              required
              name="pin"
              type="tel"
              value={form.pin}
              onChange={handleChange}
            />
          </div>


          <div className="full">

            <label>
              Full Address
            </label>

            <textarea
              required
              name="address"
              rows="4"
              value={form.address}
              onChange={handleChange}
            />

          </div>

        </div>


        <div className="checkout-bottom">

          <div>

            <span>
              Total payable
            </span>

            <strong>
              ₹{total.toLocaleString()}
            </strong>

          </div>

          <button
            className="buy-btn"
            type="submit"
          >
            CONTINUE TO PAYMENT →
          </button>

        </div>

      </form>

    </section>
  );
}