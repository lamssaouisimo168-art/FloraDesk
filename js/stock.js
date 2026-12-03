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

function validerFormulaire(){

    let name = document.querySelector("#name").value.trim();
    let category = document.querySelector("#category").value.trim();
    let exposition = document.querySelector("#exposition").value.trim();
    let quantity = document.querySelector("#quantity").value;
    let price = document.querySelector("#price").value;
    let image = document.querySelector("#image").value.trim();

    let regexNom = /^[A-Za-zÀ-ÿ\s'-]{2,40}$/;
    let regexTexte = /^[A-Za-zÀ-ÿ\s'-]{2,40}$/;
    let regexImage = /^https?:\/\/.+\.(jpg|jpeg|png|webp)$/i;

    if(!regexNom.test(name)){
        alert("Nom invalide");
        return false;
    }

    if(!regexTexte.test(category)){
        alert("Catégorie invalide");
        return false;
    }

    if(!regexTexte.test(exposition)){
        alert("Exposition invalide");
        return false;
    }

    if(quantity === "" || Number(quantity) < 0 || !Number.isInteger(Number(quantity))){
        alert("Quantité invalide");
        return false;
    }

    if(price === "" || Number(price) <= 0){
        alert("Prix invalide");
        return false;
    }

    if(image !== "" && !regexImage.test(image)){
        alert("URL image invalide");
        return false;
    }

    return true;
}

let modifierForm = document.querySelector("#modifierForm");


modifierForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if(!validerFormulaire()){
    return;
}

    let plant = {
        id: plantAModifier,
        name: document.querySelector("#name").value,
        scientificName: document.querySelector("#scientificName").value,
        category: document.querySelector("#category").value,
        exposition: document.querySelector("#exposition").value,
        watering: document.querySelector("#watering").value,
        quantity: Number(document.querySelector("#quantity").value),
        price: Number(document.querySelector("#price").value),
        image: document.querySelector("#image").value
    };

    if (plantAModifier) {
        let index = plants.findIndex(p => p.id == plantAModifier);
        plants[index] = plant;
    } else {
        plant.id = "plt-" + Date.now();
        plants.push(plant);
    }

    modal.classList.add("hidden");
    currentPage = 1;
    afficherplants();
});



function ajouterPlant(){
    plantAModifier = null;
    document.querySelector("#modalTitle").textContent = "Ajouter une plante";
    document.querySelector("#modifierForm").reset();
    modal.classList.remove("hidden");
}