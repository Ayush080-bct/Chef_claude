import { use, useState } from "react";
import ClaudeRecipe from "./ClaudeRecipe";
import IngridentList from "./IngridentList";


const Main = () => {
  const [ingredients, setingridents] = useState([
    "all the main spices",
    "pasta",
    "ground beef",
    "tomato paste",
  ]);
  const [recipeShown, isrecipeShown] = useState(false);
  console.log(ingredients);

 
  const handleSubmit = (formData) => {
    const newIngredient = formData.get("ingredient");
    setingridents((prev) => [...prev, newIngredient]);
  };
  function handleClick() {
    isrecipeShown((prev) => (prev = !prev));
  }
  return (
    <main>
      <form action={handleSubmit} className="add-ingredient-form">
        <input
          type="text"
          placeholder="e.g oregano"
          aria-label="Add ingredient"
          name="ingredient"
        />
        <button> Add ingrident</button>
      </form>
      {ingredients.length > 0 && 
                <IngridentList ingredients={ingredients}
                click={handleClick} />
            }
      {recipeShown && <ClaudeRecipe  />}
    </main>
  );
};
export default Main;
