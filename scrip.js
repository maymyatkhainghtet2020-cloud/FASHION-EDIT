// Welcome message
console.log("Welcome to THE FASHION EDIT!")
//Display a message when a model card is clicked
const modelCards = document.querySelectorAll(".model-card");
modelCards.forEach(card => {

    card.addEventListener("click", function() {

        const modelName = this.querySelector("h3").textContent;

        alert("Welcome to the world of " + modelName + "!");

    });

});