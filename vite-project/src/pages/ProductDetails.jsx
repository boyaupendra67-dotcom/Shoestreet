import {
  useState
} from "react";

import {
  Link,
  useNavigate,
  useParams
} from "react-router-dom";

import {
  FiHeart,
  FiMinus,
  FiPlus,
  FiShoppingBag
} from "react-icons/fi";

import {
  useShop
} from "../context/ShopContext";

export default function ProductDetails() {

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const {
    products,
    addToCart,
    toggleWishlist,
    isWishlisted
  } = useShop();

  const product =
    products.find(
      p => p.id === Number(id)
    );

  const [size, setSize] =
    useState(8);

  const [qty, setQty] =
    useState(1);

  const [selectedImage, setSelectedImage] =
    useState(0);

  if (!product) {

    return (

      <div className="empty page-empty">

        <h2>
          Product not found
        </h2>

        <Link
          className="hero-btn"
          to="/products"
        >
          Back to Shop
        </Link>

      </div>
    );
  }

  const buyNow = () => {

    addToCart(
      product,
      size,
      qty
    );

    navigate("/cart");
  };

  return (

    <section className="section details">

      <div className="details-gallery">

        <div className="details-img">

          <img
            src={(product.images || [product.image])[selectedImage]}
            alt={product.name}
          />

        </div>

        <div className="details-thumbnails">
          {(product.images || [product.image]).map((image, index) => (
            <button
              type="button"
              key={image}
              className={selectedImage === index ? "active" : ""}
              onClick={() => setSelectedImage(index)}
              aria-label={`View ${product.name} image ${index + 1}`}
            >
              <img src={image} alt="" />
            </button>
          ))}
        </div>

      </div>


      <div className="details-info">

        <small>
          {product.gender}
          {" / "}
          {product.category}
        </small>

        <h1>
          {product.name}
        </h1>

        <div className="rating big">

          ★ {product.rating}

          <span>
            Verified ratings
          </span>

        </div>

        <div className="details-price">

          ₹{product.price.toLocaleString()}

          <del>
            ₹{product.oldPrice.toLocaleString()}
          </del>

        </div>

        <p className="muted">

          Premium everyday footwear
          made for comfort,
          durability and effortless style.

        </p>

        <hr />


        <label className="field-label">
          SELECT SIZE
        </label>

        <div className="sizes">

          {[6, 7, 8, 9, 10, 11].map(
            s => (

              <button
                key={s}
                className={
                  size === s
                    ? "selected"
                    : ""
                }
                onClick={() =>
                  setSize(s)
                }
              >
                {s}
              </button>

            )
          )}

        </div>


        <label className="field-label">
          QUANTITY
        </label>

        <div className="qty">

          <button
            onClick={() =>
              setQty(
                Math.max(1, qty - 1)
              )
            }
          >
            <FiMinus />
          </button>

          <b>
            {qty}
          </b>

          <button
            onClick={() =>
              setQty(qty + 1)
            }
          >
            <FiPlus />
          </button>

        </div>


        <div className="detail-actions">

          <button
            className="add-btn large"
            onClick={() =>
              addToCart(
                product,
                size,
                qty
              )
            }
          >

            <FiShoppingBag />

            Add to Cart

          </button>

          <button
            className={`heart-large ${
              isWishlisted(product.id)
                ? "active"
                : ""
            }`}
            onClick={() =>
              toggleWishlist(product)
            }
          >

            <FiHeart />

          </button>

        </div>


        <button
          className="buy-btn"
          onClick={buyNow}
        >
          BUY NOW
        </button>

      </div>

    </section>
  );
}