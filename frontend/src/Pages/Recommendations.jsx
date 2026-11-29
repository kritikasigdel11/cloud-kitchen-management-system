
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Recommendations.css";

// Import local food images
import bubbleTea from "../assets/project-images/bubble-tea.png";
import chowmein from "../assets/project-images/chowmein.jpg";
import coldCoffee from "../assets/project-images/cold-coffee.jpg";
import cookies from "../assets/project-images/cookies.jpg";
import friedRice from "../assets/project-images/fried-rice.jpg";
import fruitBowl from "../assets/project-images/fruit-bowl.jpg";
import greenSalad from "../assets/project-images/green-salad.jpg";
import lemonade from "../assets/project-images/lemonade.jpg";
import miniBurger from "../assets/project-images/mini-burger.jpg";
import miniCakes from "../assets/project-images/mini-cakes.jpg";
import panPizza from "../assets/project-images/pan-pizza.jpg";
import peachIcedTea from "../assets/project-images/peach-iced-tea.jpg";
import sandwich from "../assets/project-images/sandwich.jpg";
import springRolls from "../assets/project-images/spring-rolls.jpg";
import thupka from "../assets/project-images/thupka.jpg";
import vegBiryani from "../assets/project-images/veg-biryani.jpg";
import vegMomo from "../assets/project-images/veg-momo.jpg";

// Match database image filenames with local images
const imageMap = {
  "bubble-tea.png": bubbleTea,
  "chowmein.jpg": chowmein,
  "cold-coffee.jpg": coldCoffee,
  "cookies.jpg": cookies,
  "fried-rice.jpg": friedRice,
  "fruit-bowl.jpg": fruitBowl,
  "green-salad.jpg": greenSalad,
  "lemonade.jpg": lemonade,
  "mini-burger.jpg": miniBurger,
  "mini-cakes.jpg": miniCakes,
  "pan-pizza.jpg": panPizza,
  "peach-iced-tea.jpg": peachIcedTea,
  "sandwich.jpg": sandwich,
  "spring-rolls.jpg": springRolls,
  "thupka.jpg": thupka,
  "veg-biryani.jpg": vegBiryani,
  "veg-momo.jpg": vegMomo,
};

// Find the correct image for each food
const getFoodImage = (imagePath, foodName) => {
  if (imagePath) {
    const fileName = imagePath.split("/").pop();

    if (imageMap[fileName]) {
      return imageMap[fileName];
    }
  }

  const fallbackMap = {
    "Mini Cakes": miniCakes,
    Cookies: cookies,
    "Spring Rolls": springRolls,
    "Fruit Bowl": fruitBowl,
    "Green Salad": greenSalad,
    "Bubble Tea": bubbleTea,
    Sandwich: sandwich,
    "Pan Pizza": panPizza,
    "Mini Burger": miniBurger,
    "Veg Momo": vegMomo,
    "Veg Biryani": vegBiryani,
    Thupka: thupka,
    "Peach Iced Tea": peachIcedTea,
    Lemonade: lemonade,
    "Fried Rice": friedRice,
    "Cold Coffee": coldCoffee,
    Chowmein: chowmein,
  };

  return fallbackMap[foodName] || null;
};

function Recommendations() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRecommendations = async () => {
      try {
        const response = await fetch("http://127.0.0.1:5000/api/menu");

        if (!response.ok) {
          throw new Error("Could not load recommendations.");
        }

        const data = await response.json();

        const availableFoods = data
          .filter((food) => food.is_available !== false)
          .map((food) => ({
            ...food,
            image: getFoodImage(food.image, food.name),
          }));

        setFoods(availableFoods);
      } catch (err) {
        setError(err.message || "Could not load recommendations.");
      } finally {
        setLoading(false);
      }
    };

    loadRecommendations();
  }, []);

  // Order the selected recommended food directly
  const handleOrderNow = (food) => {
    const selectedFood = {
      ...food,
      quantity: 1,
    };

    navigate("/checkout", {
      state: {
        cart: [selectedFood],
      },
    });
  };

  return (
    <div className="recommendations-page">
      <div className="recommendations-header">
        <h1>Recommended For You ❤️</h1>
        <p>Discover delicious food from our cloud kitchen.</p>
      </div>

      {loading && <p>Loading recommendations...</p>}

      {error && (
        <p className="recommendations-error">{error}</p>
      )}

      {!loading && !error && foods.length === 0 && (
        <p>No food recommendations are available right now.</p>
      )}

      {!loading && !error && foods.length > 0 && (
        <div className="recommendations-grid">
          {foods.map((food) => (
            <div
              className="recommendation-card"
              key={food.id || food.name}
            >
              {food.image ? (
                <img
                  src={food.image}
                  alt={food.name}
                  className="recommendation-image"
                />
              ) : (
                <div className="recommendation-no-image">
                  🍽️
                </div>
              )}

              <div className="recommendation-details">
                <h3>{food.name}</h3>

                <p>{food.category}</p>

                <strong>Rs. {food.price}</strong>

                <button
                  type="button"
                  className="recommendation-button"
                  onClick={() => handleOrderNow(food)}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Recommendations;
