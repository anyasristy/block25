import Plant from "./Plant";
import "./plants.css";
export default function Plants({ plants, add_cart }) {
  return (
    <section className="plants">
      <h2>Plants</h2>
      <ul>
        {plants.map((plant) => (
          <Plant key={plant.id} plant={plant} add_cart={add_cart} />
        ))}
      </ul>
    </section>
  );
}