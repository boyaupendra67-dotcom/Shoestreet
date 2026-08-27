import { Link } from "react-router-dom";

import ProductCard from "../compnents/ProductCard";
import { useShop } from "../context/ShopContext";

export default function Home() {
  const { products } = useShop();

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span>STEP INTO STYLE</span>
          <h1>
            Find your <strong>stride.</strong>
          </h1>
          <p>Fresh footwear for every move, mood, and moment.</p>
          <Link className="hero-btn" to="/products">
            Shop the collection
          </Link>
        </div>
      </section>

      <section className="section light">
        <div className="section-head">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>Featured footwear</h2>
          </div>
          <Link to="/products">View all</Link>
        </div>

        <div className="product-grid">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </>
  );
}