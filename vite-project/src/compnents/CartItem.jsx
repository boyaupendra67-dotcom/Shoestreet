import { FiHeart, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { useShop } from "../context/ShopContext";

export default function CartItem({ item }) {
  const {
    removeFromCart,
    updateCartQuantity,
    toggleWishlist,
    isWishlisted
  } = useShop();

  return (
    <article className="cart-item">
      <img className="cart-item-image" src={item.image} alt={item.name} />

      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>Size: {item.size}</p>
        <strong>₹{item.price.toLocaleString()}</strong>

        <div className="cart-item-actions">
          <div className="quantity-control">
            <button
              type="button"
              aria-label={`Decrease quantity of ${item.name}`}
              onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
            >
              <FiMinus />
            </button>
            <span>{item.quantity}</span>
            <button
              type="button"
              aria-label={`Increase quantity of ${item.name}`}
              onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
            >
              <FiPlus />
            </button>
          </div>

          <button
            type="button"
            className="text-btn"
            onClick={() => toggleWishlist(item)}
          >
            <FiHeart />
            {isWishlisted(item.id) ? "Saved" : "Save"}
          </button>

          <button
            type="button"
            className="text-btn danger"
            onClick={() => removeFromCart(item.key)}
          >
            <FiTrash2 />
            Remove
          </button>
        </div>
      </div>

      <strong className="cart-item-total">
        ₹{(item.price * item.quantity).toLocaleString()}
      </strong>
    </article>
  );
}
