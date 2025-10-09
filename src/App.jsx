import { useState } from "react";
import PLANTS from "./data";
import PlantList from "./components/plants_list_comp";
import Cart from "./components/cart_update";
export default function App() {
  const [cart, new_cart] = useState([]);
  const add_cart = (plant) => {
    new_cart((previous_cart_item) => {
      const existing = previous_cart_item.find((item) => item.id === plant.id);
      if (existing) {
        return previous_cart_item.map((item) =>
          item.id === plant.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else{
        return [...previous_cart_item, { ...plant, quantity: 1 }];
      }
    });
  };
  const quantity_update = (id, amount) => {
    new_cart((previous_cart_item) =>
      previous_cart_item
        .map((item)=>
          item.id === id
            ? { ...item,quantity:item.quantity+amount}:item
        )
        .filter((item)=>item.quantity>0)
    );
  };
  return (
    <div className="app">
      <h1>Proper Plants</h1>
      <div className="container">
        <div className="plants-section">
          <h2>Plants</h2>
          <PlantList plants={PLANTS} add_cart={add_cart}/>
        </div><Cart cart={cart} quantity_update={quantity_update}/></div>
    </div>
  );
}
