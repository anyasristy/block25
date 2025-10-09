import {useState} from "react";
import PLANTS from "./data";
import Cart from "./components/cart/Cart";
import Plants from "./componenents/plants/Plants";
export default function App() {
  const [cart, cart_use] = useState([]);
  const add_cart = (plant) => {
    const exists = cart.find((i) => i.id === plant.id);
    if (exists) {
      cart_use(
        cart.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      const item = { ...plant, quantity: 1 };
      cart_use([...cart, item]);
    }
  };
  const remove_item_in_cart = (remove_item) => {
    cart_use(
      cart
        .map((item) =>item.id===remove_item.id?{ ...item,quantity:item.quantity-1}:item,
        )
        .filter((item) =>item.quantity> 0),
    );
  };

  return (
    <>
      <h1>Proper Plants</h1>
      <main>
        <Plants plants={PLANTS} add_cart={add_cart} />
        <Cart
          cart={cart}
          remove_item_in_cart={remove_item_in_cart}
          add_cart={add_cart}
        />
      </main>
    </>
  );
}