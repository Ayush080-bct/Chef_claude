import { useState } from "react";
import ReactMarkdown from "react-markdown";

export default function ClaudeRecipe({ ingredients }) {
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchRecipe() {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:3000/api/recipe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ingredients }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error);

      setRecipe(data.recipe);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="recipe-section">
      {!recipe && !loading && (
        <button onClick={fetchRecipe}>Generate Recipe</button>
      )}

      {loading && <p>Cooking up something delicious 🍳...</p>}

      {error && <p className="error">{error}</p>}

      {recipe && (
        <div className="suggested-recipe-container">
          <ReactMarkdown>{recipe}</ReactMarkdown>
        </div>
      )}
    </section>
  );
}
