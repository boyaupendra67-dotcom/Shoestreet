import { Link } from "react-router-dom";

import {
  FiInstagram,
  FiFacebook,
  FiTwitter
} from "react-icons/fi";

export default function Footer() {

  return (

    <footer>

      <div className="footer-grid">

        <div>

          <div className="logo footer-logo">
            SHOE<span>STREET</span>
          </div>

          <p>
            Step into style.
            Discover footwear designed
            for every journey.
          </p>

          <div className="socials">

            <FiInstagram />
            <FiFacebook />
            <FiTwitter />

          </div>

        </div>

        <div>

          <h3>Shop</h3>

          <Link to="/products?gender=Men">
            Men
          </Link>

          <Link to="/womens">
            Women
          </Link>

          <Link to="/kids">
            Kids
          </Link>

          <Link to="/products?category=Sports">
            Sports
          </Link>

        </div>

        <div>

          <h3>Help</h3>

          <Link to="/contact">
            Contact Us
          </Link>

          <Link to="/shipping">
            Shipping
          </Link>

          <Link to="/returns">
            Returns
          </Link>

          <Link to="/faq">
            FAQ
          </Link>

        </div>

      </div>

      <div className="copyright">
        © 2026 ShoeStreet.
        All rights reserved.
      </div>

    </footer>
  );
}