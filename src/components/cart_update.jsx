import ItemsInCart from "./items_in_cart.jsx";
export default function Cart({cart,quantity_update }) {
  return (
    <div className="cart">
      <h2>Cart</h2>
      {cart.length===0?(
        <p>Empty</p>
      ) : (
        cart.map((item) => (
          <ItemsInCart key={item.id} item={item} quantity_update={quantity_update}
          />
        ))
      )}
    </div>
  );
}
