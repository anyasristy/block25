import CartItem from "./CartItem";

import "./cart.css";

export default function Cart({ cart, remove_item_in_cart, add_cart }) {
  return (
    <section className="cart">
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul>
            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                add_cart={add_cart}
                remove_item_in_cart={remove_item_in_cart}
              />
            ))}
          </ul>
        </>
      )}
    </section>
  );
}