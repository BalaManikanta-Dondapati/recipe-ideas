import { useState } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";

export default function Home() {
  const [recipes, setRecipes] = useState([]);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-green-600 mb-6">
        🍳 Recipe Ideas
      </h1>

      <SearchBar setRecipes={setRecipes} />

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 mt-8">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>

      {recipes.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          Start by searching ingredients like "chicken", "tomato", or "egg".
        </p>
      )}
    </div>
  );
}
