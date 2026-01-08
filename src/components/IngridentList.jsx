export default function IngridentList(props){
     const ingrdientlistitem = props.ingredients.map((ingredient) => {
    return <li key={ingredient}>{ingredient}</li>;
  });
    return(
        
     <section className="Add">
        <div className="make">
            <h2>Ingredients on hand:</h2>
                    <ul className="ingredients-list" aria-live="polite">{ingrdientlistitem}</ul>
        </div>
                {props.ingredients.length >3 && <div className="get-recipe-container">
                    <div>
                        <h3>Ready for a recipe?</h3>
                        <p>Generate a recipe from your list of ingredients.</p>
                    </div>
                    <button onClick={props.click}>Get a recipe</button>
                    </div>}
      </section>
    )
}