import { useState } from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser,
  FiMenu,
  FiX
} from "react-icons/fi";

import { useShop } from "../context/ShopContext";

export default function Navbar() {

  const [open, setOpen] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [profileOpen, setProfileOpen] =
    useState(false);

  const [profile, setProfile] =
    useState({
      name: "Alex Johnson",
      mobile: "+91 98765 43210",
      email: "alex.johnson@example.com",
      address: "24 Park Street, Bengaluru, Karnataka 560001"
    });

  const navigate =
    useNavigate();

  const {
    cartCount,
    wishlist,
    orders,
    cancelOrder
  } = useShop();

  const submitSearch = (e) => {

    e.preventDefault();

    navigate(
      `/products?search=${encodeURIComponent(
        search
      )}`
    );

    setOpen(false);
  };

  return (
    <header className="navbar">

      <div className="nav-inner">

        <Link
          to="/"
          className="nav-image"
          aria-label="Home"
        >
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAe_N4Av8fYYiHQgouf9q5LG5K-DAGZZSwWbYJwtkmEA&s=10"
            alt=""
          />
        </Link>

        <nav
          className={`nav-links ${
            open ? "show" : ""
          }`}
        >

          <Link to="/">
            Home
          </Link>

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

          <Link to="/products?new=true">
            New Arrivals
          </Link>

        </nav>

        <div className="nav-actions">

          <form
            className="search"
            onSubmit={submitSearch}
          >

            <FiSearch />

            <input
              value={search}
              onChange={e =>
                setSearch(e.target.value)
              }
              placeholder="Search shoes..."
            />

          </form>

          <Link
            to="/wishlist"
            className="icon-btn"
          >

            <FiHeart />

            <b>
              {wishlist.length}
            </b>

          </Link>

          <Link
            to="/cart"
            className="icon-btn"
          >

            <FiShoppingBag />

            <b>
              {cartCount}
            </b>

          </Link>

          <Link className="nav-auth-btn" to="/login">
            Login
          </Link>

          <Link className="nav-auth-btn nav-outline-btn" to="/register">
            Register
          </Link>

          <div className="profile-wrap">

            <button
              className="profile-btn"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-label="Open profile"
              aria-expanded={profileOpen}
            >
              <FiUser />
            </button>

            {profileOpen && (
              <div className="profile-panel">
                <div className="profile-panel-head">
                  <div>
                    <span className="eyebrow">MY ACCOUNT</span>
                    <h3>Profile details</h3>
                  </div>

                  <button
                    className="profile-close"
                    onClick={() => setProfileOpen(false)}
                    aria-label="Close profile"
                  >
                    <FiX />
                  </button>
                </div>

                <div className="profile-orders">
                  <div className="profile-orders-title">
                    <span className="eyebrow">ORDER HISTORY</span>
                    <strong>{orders.length} order{orders.length === 1 ? "" : "s"}</strong>
                  </div>

                  {orders.length === 0 ? (
                    <p className="profile-empty">No confirmed orders yet.</p>
                  ) : (
                    orders.map(order => (
                      <div className="profile-order" key={order.order}>
                        {order.items?.[0]?.image && (
                          <img
                            src={order.items[0].image}
                            alt={order.items[0].name}
                          />
                        )}
                        <div>
                          <strong>#{order.order}</strong>
                          <span>{order.date}</span>
                          <span className={order.status === "Cancelled" ? "order-cancelled" : "order-confirmed"}>
                            {order.status || "Confirmed"}
                          </span>
                        </div>
                        <div className="profile-order-actions">
                          <b>₹{order.total.toLocaleString()}</b>
                          {order.status !== "Cancelled" && (
                            <button
                              className="cancel-order"
                              onClick={() => cancelOrder(order.order)}
                            >
                              Cancel
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <label>
                  Name
                  <input
                    value={profile.name}
                    onChange={e =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                  />
                </label>

                <label>
                  Mobile number
                  <input
                    value={profile.mobile}
                    onChange={e =>
                      setProfile({ ...profile, mobile: e.target.value })
                    }
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    value={profile.email}
                    onChange={e =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </label>

                <label>
                  Address
                  <textarea
                    value={profile.address}
                    onChange={e =>
                      setProfile({ ...profile, address: e.target.value })
                    }
                    rows="3"
                  />
                </label>
              </div>
            )}

          </div>

          <button
            className="menu-btn"
            onClick={() =>
              setOpen(!open)
            }
          >
            {open
              ? <FiX />
              : <FiMenu />}
          </button>

        </div>

      </div>

    </header>
  );
}