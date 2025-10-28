import axios from "axios";

const BASE = "https://www.themealdb.com/api/json/v1/1";

export async function searchByIngredient(ingredient) {
  try {
    const response = await axios.get(`${BASE}/filter.php?i=${ingredient}`);
    return response.data;
  } catch (err) {
    console.error("Error fetching recipes:", err);
    return { meals: [] };
  }
}

export async function getMealById(id) {
  try {
    const response = await axios.get(`${BASE}/lookup.php?i=${id}`);
    return response.data;
  } catch (err) {
    console.error("Error fetching meal details:", err);
    return { meals: [] };
  }
}

