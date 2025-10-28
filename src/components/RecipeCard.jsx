import { useState } from "react";
import RecipeModal from "./RecipeModal";
import { getMealById } from "../utils/api";

export default function RecipeCard({ recipe }) {
  const [open, setOpen] = useState(false);
  const [mealDetails, setMealDetails] = useState(null);

  const handleOpen = async () => {
    const data = await getMealById(recipe.idMeal);
    setMealDetails(data.meals[0]);
    setOpen(true);
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center">
      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="rounded-lg mb-3 w-full h-48 object-cover"
      />
      <h3 className="font-semibold text-lg mb-2">{recipe.strMeal}</h3>
      <button
        onClick={handleOpen}
        className="text-green-600 font-medium hover:underline"
      >
        View Recipe →
      </button>

      {open && (
        <RecipeModal meal={mealDetails} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}
