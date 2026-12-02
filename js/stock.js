//stock.js


function modifierPlant(id) {
    let selectedPlant = plants.find(plant => plant.id == id);

    document.querySelector("#name").value = selectedPlant.name;
    document.querySelector("#scientificName").value = selectedPlant.scientificName;
    document.querySelector("#category").value = selectedPlant.category;
    document.querySelector("#exposition").value = selectedPlant.exposition;
    document.querySelector("#watering").value = selectedPlant.watering;
    document.querySelector("#quantity").value = selectedPlant.quantity;
    document.querySelector("#price").value = selectedPlant.price;
    document.querySelector("#image").value = selectedPlant.image;

    document.querySelector("#modal").classList.remove("hidden");
}


let modal = document.querySelector("#modal");
let closeModal = document.querySelector("#closeModal");

closeModal.addEventListener("click", () => {
    modal.classList.add("hidden");
});