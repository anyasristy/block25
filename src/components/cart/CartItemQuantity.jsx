export default function CartItemQuantity({ item, remove_item_in_cart, add_cart }) {
  return (
    <div className="cart-item-quantity">
      <button onClick={() => remove_item_in_cart(item)}>-</button>
      <span>{item.quantity}</span>
      <button onClick={() => add_cart(item)}>+</button>
    </div>
  );
}
