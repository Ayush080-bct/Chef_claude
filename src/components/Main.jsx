import { useState } from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngredientList from "./IngridentList";

export default function Main() {
  const [ingredients, setIngredients] = useState([

  ]);

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const newIngredient = formData.get("ingredient")?.trim();

    if (!newIngredient) return;

    setIngredients(prev => [...prev, newIngredient]);
    event.target.reset();
  }

  return (
    <main>
      <form onSubmit={handleSubmit} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g oregano"
          aria-label="Add ingredient"
          name="ingredient"
          required
        />
        <button>Add ingredient</button>
      </form>

      {ingredients.length > 0 && (
        <IngredientList ingredients={ingredients} />
      )}

      {ingredients.length > 3 && (
        <ClaudeRecipe ingredients={ingredients} />
      )}
    </main>
  );
}
