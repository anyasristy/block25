export default function Plant({ plant, add_cart }) {
  return (
    <li className="plant">
      <figure>{plant.image}</figure>
      <h3>{plant.name}</h3>
      <button onClick={() => add_cart(plant)}>Add to cart</button>
    </li>
  );
}