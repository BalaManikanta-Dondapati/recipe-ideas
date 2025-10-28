import { useState } from "react";
import { searchByIngredient } from "../utils/api";

export default function SearchBar({ setRecipes }) {
  const [ingredient, setIngredient] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!ingredient.trim()) return;
    const data = await searchByIngredient(ingredient.trim());
    setRecipes(data.meals || []);
  };

  return (
    <form onSubmit={handleSearch} className="flex justify-center gap-3">
      <input
        type="text"
        placeholder="Enter ingredient (e.g., chicken)"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        className="border border-gray-300 rounded-lg px-4 py-2 w-2/3 focus:ring-2 focus:ring-green-400 outline-none"
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition"
      >
        Search
      </button>
    </form>
  );
}
