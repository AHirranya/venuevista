import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../api";

function VenueDetails() {
  const { id } = useParams();

  const [venue, setVenue] = useState(null);
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(
      localStorage.getItem(`venuevista_cart_${id}`) || "[]"
    );

    setCart(savedCart);

    const fetchData = async () => {
      try {
        const venueRes = await API.get(`/venues/${id}`);
        const menuRes = await API.get(`/menu/venue/${id}`);

        setVenue(venueRes.data);
        setMenu(menuRes.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchData();
  }, [id]);

  const saveCart = (updatedCart) => {
    setCart(updatedCart);
    localStorage.setItem(`venuevista_cart_${id}`, JSON.stringify(updatedCart));
  };

  const addToCart = (item) => {
    if (!item.is_available) {
      alert("This item is currently unavailable.");
      return;
    }

    const existingItem = cart.find((cartItem) => cartItem.id === item.id);

    if (existingItem) {
      const updatedCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );

      saveCart(updatedCart);
    } else {
      const updatedCart = [
        ...cart,
        {
          id: item.id,
          name: item.name,
          price: Number(item.price),
          quantity: 1
        }
      ];

      saveCart(updatedCart);
    }
  };

  const increaseQty = (id) => {
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );

    saveCart(updatedCart);
  };

  const decreaseQty = (id) => {
    const updatedCart = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      )
      .filter((item) => item.quantity > 0);

    saveCart(updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    saveCart(updatedCart);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const foodTotal = cart.reduce(
    (total, item) => total + Number(item.price) * Number(item.quantity),
    0
  );

  if (!venue) {
    return <div className="page">Loading...</div>;
  }

  return (
    <div className="page">
      <div className="details-card">
        <img
          src={
            venue.image_url ||
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
          }
          alt={venue.name}
        />

        <div>
          <h2>{venue.name}</h2>
          <p>{venue.description}</p>
          <p>
            {venue.location}, {venue.city}
          </p>
          <p>Type: {venue.type}</p>
          <p>Capacity: {venue.capacity}</p>
          <p>Rating: {venue.rating}</p>

          <Link className="small-btn" to={`/booking/${venue.id}`}>
            Continue to Booking
          </Link>
        </div>
      </div>

      <div className="menu-cart-layout">
        <div>
          <h2>Active Digital Menu</h2>

          <div className="menu-grid">
            {menu.map((item) => (
              <div className="menu-card" key={item.id}>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>{item.category}</p>
                <strong>₹{item.price}</strong>
                <p>{item.is_available ? "Available" : "Unavailable"}</p>

                <button
                  disabled={!item.is_available}
                  onClick={() => addToCart(item)}
                >
                  Add to Pre-order
                </button>
              </div>
            ))}

            {menu.length === 0 && <p>No menu items found.</p>}
          </div>
        </div>

        <div className="cart-box">
          <h2>Pre-order Cart</h2>

          {cart.length === 0 && <p>No food items selected yet.</p>}

          {cart.map((item) => (
            <div className="cart-item" key={item.id}>
              <div>
                <h4>{item.name}</h4>
                <p>₹{item.price} × {item.quantity}</p>
              </div>

              <div className="cart-actions">
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => increaseQty(item.id)}>+</button>
              </div>

              <button className="danger-btn" onClick={() => removeItem(item.id)}>
                Remove
              </button>
            </div>
          ))}

          {cart.length > 0 && (
            <>
              <h3>Total: ₹{foodTotal}</h3>

              <button className="danger-btn" onClick={clearCart}>
                Clear Cart
              </button>

              <Link className="small-btn full-btn" to={`/booking/${venue.id}`}>
                Book with Food
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default VenueDetails;