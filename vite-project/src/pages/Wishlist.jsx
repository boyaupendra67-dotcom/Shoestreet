import {
  Link
} from "react-router-dom";

import ProductCard
  from "../compnents/ProductCard";

import {
  useShop
} from "../context/ShopContext";

export default function Wishlist() {

  const {
    wishlist
  } = useShop();

  return (

    <section className="section wishlist-page">

      <div className="page-title">

        <span className="eyebrow">
          YOUR PICKS
        </span>

        <h1>Wishlist</h1>
        <p>{wishlist.length} saved {wishlist.length === 1 ? "shoe" : "shoes"}</p>

      </div>


      {wishlist.length ? (

        <div className="product-grid">

          {wishlist.map(product => (

            <ProductCard
              key={product.id}
              product={product}
            />

          ))}

        </div>

      ) : (

        <div className="empty wishlist-empty">

          <h2>
            Nothing saved yet
          </h2>

          <p>Keep your favorite pairs here while you decide.</p>

          <Link
            className="hero-btn"
            to="/products"
          >
            Explore Shoes
          </Link>

        </div>

      )}

    </section>
  );
}