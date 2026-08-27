import {
  Link
} from "react-router-dom";

import {
  FiHeart,
  FiShoppingBag
} from "react-icons/fi";

import {
  useShop
} from "../context/ShopContext";

export default function ProductCard({
  product
}) {

  const {
    toggleWishlist,
    isWishlisted,
    addToCart
  } = useShop();

  return (

    <article className="product-card">

      <div className="product-img">

        {product.badge && (
          <span className="badge">
            {product.badge}
          </span>
        )}

        <button
          className={`wish ${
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

        <Link
          to={`/products/${product.id}`}
        >

          <img
            src={product.image}
            alt={product.name}
          />

        </Link>

      </div>

      <div className="product-info">

        <small>
          {product.gender}
          {" • "}
          {product.category}
        </small>

        <Link
          to={`/products/${product.id}`}
        >

          <h3>
            {product.name}
          </h3>

        </Link>

        <div className="rating">
          ★ {product.rating}
        </div>

        <div className="price">

          ₹{product.price.toLocaleString()}

          <del>
            ₹{product.oldPrice.toLocaleString()}
          </del>

        </div>

        <button
          className="add-btn"
          onClick={() =>
            addToCart(
              product,
              8,
              1
            )
          }
        >

          <FiShoppingBag />

          Add to Cart

        </button>

      </div>

    </article>
  );
}