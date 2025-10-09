export default function PlantList({plants, add_cart}) {
    return (
        <div className="plant-list">
            {plants.map((plant)=>(
                <PlantsImageComp key={plant.id} plant={plant} add_cart={add_cart}/>
            ))}
        </div>
    );
}