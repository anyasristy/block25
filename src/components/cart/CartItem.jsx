import CartItemQuantity from "./CartItemQuantity";

export default function CartItem({ item, remove_item_in_cart, add_cart }) {
  return (
    <li className="cart-item">
      <div>
        {item.image} {item.name}
      </div>
      <CartItemQuantity
        item={item}
        remove_item_in_cart={remove_item_in_cart}
        add_cart={add_cart}
      />
    </li>
  );
}
