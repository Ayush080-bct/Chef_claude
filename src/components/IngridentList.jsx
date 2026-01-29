export default function IngredientList({ ingredients }) {
  const ingredientListItems = ingredients.map((ingredient, index) => (
    <li key={`${ingredient}-${Date.now()}-${index}`}>{ingredient}</li>
  ));

  return (
    <section className="Add">
      <div className="make">
        <h2>Ingredients on hand:</h2>
        <ul className="ingredients-list" aria-live="polite">
          {ingredientListItems}
        </ul>
      </div>
    </section>
  );
}
