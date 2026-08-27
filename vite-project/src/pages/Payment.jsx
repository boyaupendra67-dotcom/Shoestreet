import {useState} from "react";

import {useNavigate} from "react-router-dom";

import {useShop} from "../context/ShopContext";

export default function Payment() {

  const navigate =
    useNavigate();

  const {total,cart,addOrder} = useShop();

  const [method, setMethod] =useState("card");

  const [card, setCard] =
    useState({
      number: "",
      name: "",
      expiry: "",
      cvv: ""
    });

  const [upi, setUpi] = useState("");

  const [error, setError] = useState("");


  const handlePayment =(e) => {

      e.preventDefault();

      if (!cart.length) {

        navigate("/cart");
        return;

      }


      // CARD

      if (
        method === "card" &&
        Object.values(card)
          .some(value =>
            !value.trim()
          )
      ) {

        setError(
          "Please fill all card details."
        );

        return;
      }


      // UPI

      if (
        method === "upi" &&
        !upi.includes("@")
      ) {

        setError(
          "Enter a valid demo UPI ID."
        );

        return;
      }


      setError("");


      const order =
        "SS" +
        Date.now()
          .toString()
          .slice(-8);


      const orderData = {

        order,

        total,

        method,

        items: cart.map(item => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image
        })),

        delivery: JSON.parse(
          localStorage.getItem("shoestreet-delivery") || "{}"
        ),

        date:
          new Date()
            .toLocaleString()

      };


      localStorage.setItem(
        "shoestreet-order",
        JSON.stringify(orderData)
      );

      addOrder(orderData);


      navigate("/success");
    };


  return (

    <section className="section payment">

      <div className="page-title">

        <span className="eyebrow">
          STEP 2 OF 2
        </span>

        <h1>
          Choose Payment
        </h1>

      </div>


      <div className="payment-layout">


        <div className="payment-box">


          <div className="payment-tabs">

            <button
              className={
                method === "card"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setMethod("card")
              }
            >
              💳 Card
            </button>


            <button
              className={
                method === "upi"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setMethod("upi")
              }
            >
              📱 UPI
            </button>


            <button
              className={
                method === "cod"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setMethod("cod")
              }
            >
              💵 COD
            </button>

          </div>


          <form
            onSubmit={handlePayment}
          >


            {/* CARD */}

            {method === "card" && (

              <div className="form-grid">

                <div>

                  <label>
                    Card Number
                  </label>

                  <input
                    required
                    value={card.number}
                    onChange={e =>
                      setCard({
                        ...card,
                        number:
                          e.target.value
                      })
                    }
                    placeholder="1234 5678 9012 3456"
                  />

                </div>


                <div>

                  <label>
                    Name on Card
                  </label>

                  <input
                    required
                    value={card.name}
                    onChange={e =>
                      setCard({
                        ...card,
                        name:
                          e.target.value
                      })
                    }
                  />

                </div>


                <div>

                  <label>
                    Expiry
                  </label>

                  <input
                    required
                    value={card.expiry}
                    onChange={e =>
                      setCard({
                        ...card,
                        expiry:
                          e.target.value
                      })
                    }
                    placeholder="MM/YY"
                  />

                </div>


                <div>

                  <label>
                    CVV
                  </label>

                  <input
                    required
                    value={card.cvv}
                    onChange={e =>
                      setCard({
                        ...card,
                        cvv:
                          e.target.value
                      })
                    }
                  />

                </div>

              </div>

            )}


            {/* UPI */}

            {method === "upi" && (

              <div className="upi-box">

                <label>
                  UPI ID
                </label>

                <input
                  required
                  value={upi}
                  onChange={e =>
                    setUpi(
                      e.target.value
                    )
                  }
                  placeholder="yourname@upi"
                />

                <p>
                  Demo only —
                  no real payment
                  will be processed.
                </p>

              </div>

            )}


            {/* COD */}

            {method === "cod" && (

              <div className="cod-box">

                <h3>
                  Cash on Delivery
                </h3>

                <p>
                  Pay in cash when
                  your order arrives
                  at your doorstep.
                </p>

              </div>

            )}


            {error && (

              <p className="error">
                {error}
              </p>

            )}


            <button
              className="buy-btn block"
              type="submit"
            >

              {method === "cod"
                ? "PLACE ORDER"
                : `PAY ₹${total.toLocaleString()}`}

            </button>

          </form>

        </div>


        <aside className="summary">

          <h2>
            Amount
          </h2>

          <div className="total">

            <span>
              Payable
            </span>

            <b>
              ₹{total.toLocaleString()}
            </b>

          </div>

        </aside>

      </div>

    </section>
  );
}