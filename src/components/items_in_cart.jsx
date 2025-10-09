export default function ItemsInCart({item,quantity_update}) {
  return (
    <div className="cart-item">
      <span>{item.image}{item.name}</span>
      <div className="controls">
        <button onClick={() => quantity_update(item.id, -1)}> - </button>
        <span>{item.quantity}</span>
        <button onClick={()=>quantity_update(item.id, +1)}> + </button>
      </div>
    </div>
  );
}
