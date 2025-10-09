export default function PlantsImageComp({plant,add_cart}) {
  return (
    <div className="plant-card">
      <div className="emoji">{plant.image}</div>
      <h3>{plant.name}</h3>
      <button onClick={() => add_cart(plant)}>Add to Cart</button>
    </div>
  );
}

