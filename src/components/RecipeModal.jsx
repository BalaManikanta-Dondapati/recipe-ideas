import { aiInsights } from "../data/aiData";

export default function RecipeModal({ meal, onClose }) {
  if (!meal) return null;

  // Extract ingredients list dynamically
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim() !== "") {
      ingredients.push(`${measure} ${ingredient}`);
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 max-w-lg w-full relative overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl"
        >
          &times;
        </button>

        {/* Recipe Title */}
        <h2 className="text-2xl font-bold mb-4 text-green-600">
          {meal.strMeal}
        </h2>

        {/* Recipe Image */}
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="rounded-lg mb-4 w-full h-60 object-cover"
        />

        {/* Ingredients */}
        <h3 className="font-semibold text-lg mb-2">Ingredients:</h3>
        <ul className="list-disc list-inside mb-4 text-gray-700">
          {ingredients.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        {/* Instructions */}
        <h3 className="font-semibold text-lg mb-2">Instructions:</h3>
        <p className="text-gray-700 text-sm leading-relaxed">
          {meal.strInstructions}
        </p>

        {/* YouTube Link */}
        {meal.strYoutube && (
          <a
            href={meal.strYoutube}
            target="_blank"
            rel="noreferrer"
            className="block mt-4 text-green-600 font-medium hover:underline"
          >
            Watch on YouTube 🎥
          </a>
        )}

        {/* AI Insights Section */}
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
          <h3 className="font-semibold text-lg mb-2 text-green-700">
            🤖 AI Cooking Insights
          </h3>

          {aiInsights[meal.strMeal] ? (
            <>
              <p className="text-gray-700 text-sm">
                <strong>Summary:</strong> {aiInsights[meal.strMeal].summary}
              </p>

              <ul className="list-disc list-inside text-gray-700 text-sm mt-2">
                {aiInsights[meal.strMeal].tips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>

              <p className="text-gray-700 text-sm mt-2">
                <strong>Substitutions:</strong>{" "}
                {aiInsights[meal.strMeal].substitutions.join(", ")}
              </p>

              <p className="text-gray-700 text-sm mt-2 italic">
                "{aiInsights[meal.strMeal].why}"
              </p>
            </>
          ) : (
            <p className="text-gray-700 text-sm italic">
              AI insights not available for this recipe yet — coming soon!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
