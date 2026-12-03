//stock.js

let plantAModifier = null;
function modifierPlant(id) {
    let select = plants.find(plant => plant.id == id);
    plantAModifier = id;


    document.querySelector("#name").value = select.name;
    document.querySelector("#scientificName").value = select.scientificName;
    document.querySelector("#category").value = select.category;
    document.querySelector("#exposition").value = select.exposition;
    document.querySelector("#watering").value = select.watering;
    document.querySelector("#quantity").value = select.quantity;
    document.querySelector("#price").value = select.price;
    document.querySelector("#image").value = select.image;

    document.querySelector("#modal").classList.remove("hidden");
}


let modal = document.querySelector("#modal");
let closeModal = document.querySelector("#closeModal");

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});


let modifierForm = document.querySelector("#modifierForm");

modifierForm.addEventListener("submit" ,(e)=>{
    e.preventDefault();

    let plant = plants.find(plant => plant.id == plantAModifier);
    plant.name = document.querySelector("#name").value;
    plant.scientificName = document.querySelector("#scientificName").value;
    plant.category = document.querySelector("#category").value;
    plant.exposition = document.querySelector("#exposition").value;
    plant.watering = document.querySelector("#watering").value;
    plant.quantity = Number(document.querySelector("#quantity").value);
    plant.price = Number(document.querySelector("#price").value);
    plant.image = document.querySelector("#image").value;

    modal.classList.add("hidden");
    afficherplants();
})



function ajouterPlant(){
    plantAModifier = null;
    document.querySelector("#modalTitle").textContent = "Ajouter une plante";
    document.querySelector("#modifierForm").reset();
    modal.classList.remove("hidden");
}