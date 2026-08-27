const recipes = [

    {
        name: "Chicken Biryani",
        description:
            "A flavorful Pakistani rice dish made with chicken, spices, and basmati rice.",

        ingredients: [
            "basmati rice",
            "chicken",
            "onion",
            "tomato",
            "yogurt",
            "ginger garlic paste",
            "biryani masala",
            "green chilies",
            "cooking oil",
            "salt"
        ]
    },

    {
        name: "Chicken Karahi",
        description:
            "A popular Pakistani chicken dish cooked with tomatoes, green chilies, ginger, and spices.",

        ingredients: [
            "chicken",
            "tomato",
            "onion",
            "green chilies",
            "ginger",
            "garlic",
            "red chili powder",
            "black pepper",
            "cooking oil",
            "salt"
        ]
    },

    {
        name: "Aloo Paratha",
        description:
            "A traditional Pakistani flatbread stuffed with seasoned mashed potatoes.",

        ingredients: [
            "wheat flour",
            "potatoes",
            "green chilies",
            "coriander",
            "red chili powder",
            "cumin",
            "salt",
            "cooking oil",
            "water"
        ]
    }

];


function showRecipes() {

    const selectedIngredient =
        document.getElementById("ingredient").value.toLowerCase();

    const recipeContainer =
        document.getElementById("recipes");

    recipeContainer.innerHTML = "";


    if (selectedIngredient === "") {

        recipeContainer.innerHTML =
            "<p>Please select an ingredient.</p>";

        return;
    }


    const matchingRecipes = recipes.filter(recipe =>

        recipe.ingredients.some(ingredient =>
            ingredient.includes(selectedIngredient)
        )

    );


    if (matchingRecipes.length === 0) {

        recipeContainer.innerHTML =
            "<p>No recipes found for this ingredient.</p>";

        return;
    }


    matchingRecipes.forEach(recipe => {

        const recipeDiv = document.createElement("div");

        recipeDiv.classList.add("recipe");


        recipeDiv.innerHTML = `
            <h2>${recipe.name}</h2>

            <p>${recipe.description}</p>

            <h3>Ingredients:</h3>

            <ul>
                ${recipe.ingredients
                    .map(ingredient => `<li>${ingredient}</li>`)
                    .join("")}
            </ul>
        `;


        recipeContainer.appendChild(recipeDiv);

    });

}