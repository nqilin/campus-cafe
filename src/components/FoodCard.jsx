import { Link } from "react-router";

function FoodCard(props) {
  const food = props.food;

  return (
    <div className="food-card">
      <div className="food-icon">{food.icon}</div>
      <h3>{food.name}</h3>
      <p className="category">{food.category}</p>
      <p className="price">${food.price.toFixed(2)}</p>

      {food.available ? (
        <button
          className="add-button"
          onClick={() => props.onAddToCart(food)}
        >
          Add to Cart
        </button>
      ) : (
        <div>
          <span className="sold-out-label">Sold Out</span>
          <button className="add-button disabled" disabled>
            Add to Cart
          </button>
        </div>
      )}

      <Link
        className="details-link"
        to={"/menu/" + food.id}
      >
        View details
      </Link>
    </div>
  );
}

export default FoodCard;