//stock.js


function modifierPlant(id) {
    let select = plants.find(plant => plant.id == id);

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