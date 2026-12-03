//main.js
  let currentPage = 1;
    let plantsPerPage = 12;
    let plants = [];
    let dataChargee = false;
async function afficherplants(){
   if (!dataChargee) {
    const response = await fetch('./plants.json');
    const data = await response.json();
    plants = data.plants;
    dataChargee = true;
}

    let stockTotal = document.querySelector("#stockTotal");
    stockTotal.textContent = plants.reduce((total , plant)=>total + plant.quantity, 0);

    let stockValue = document.querySelector("#stockValue");
    stockValue.textContent = plants.reduce((total , plants)=>total + (plants.quantity * plants.price), 0);

    let totalPlants = document.querySelector("#totalPlants");
    totalPlants.textContent = plants.length


    let rupture = document.querySelector("#rupture");
    rupture.textContent = plants.filter(plants=>plants.quantity<= 5).length;



    const container = document.getElementById("plants-container");

    let start =(currentPage -1)* plantsPerPage;
    let end = start + plantsPerPage;

    let plantsToShow = plants.slice(start, end);
    container.innerHTML = "";
    plantsToShow.forEach( plant =>{
   container.innerHTML += `
    <div class="bg-white p-4 border-4 shadow-2xl rounded-lg hover:scale-105 transition-transform duration-1200">

        <img src="${plant.image}" class="w-full h-40 rounded">

        <h2 class="text-lg font-bold mt-3">${plant.name}</h2>

        <p class="text-gray-500 text-sm">${plant.scientificName}</p>

        <p class="mt-2">Catégorie : ${plant.category}</p>
        <p>Exposition : ${plant.exposition}</p>
        <p>Arrosage : ${plant.watering}</p>
        <p>Quantité : ${plant.quantity}</p>

        <p class="font-bold mt-3 text-green-700">
            ${plant.price} DH

        </p>
        <div class="flex justify-around">
       <button onclick="modifierPlant('${plant.id}')" type="button"
    class="bg-green-300 duration-200 p-2 hover:scale-110 hover:bg-green-400">
    Modifier
</button>
       <button onclick="supprimerPlant('${plant.id}')" type="button"
class="bg-red-300 p-2 hover:scale-110 hover:bg-amber-600 duration-200">
    Supprimer
</button>
</div>


`;


})
 pagination()
};


 afficherplants()


 function pagination (){
    let pagination = document.querySelector("#pagination");
    let totalpagees= Math.ceil(plants.length / plantsPerPage);


    pagination.innerHTML = "";

      
    for(let i=1 ; i<=totalpagees; i++){
        pagination.innerHTML +=`
        <button onclick="changerPage(${i})"
        class="border px-3 py-2 rounded">${i}</button>`
    }
 }


 function supprimerPlant(id) {
   
    plants = plants.filter(plant => plant.id != id);

    alert("La plante est supprimée");

    afficherplants();
}

function changerPage(page) {
    currentPage = page;
    afficherplants();
}



function afficherResultat(items){
    let container = document.querySelector("#plants-container");

    container.innerHTML = "";
    

    items.forEach(plant=> {
        container.innerHTML+= `<div class="bg-white p-4 border-4 shadow-2x1 rounded-lg ">
            <img src ="${plant.image}" class="w-full h-40 rounded-lg"></img>
            <h2 class="text-lg font-bold mt-3">${plant.name}</h2>
            <p>${plant.scientificName}</p>
            <p>Catégorie : ${plant.category}</p>
            <p>Quantité : ${plant.quantity}</p>
            <p>${plant.price} DH</p>
        </div>
`;

    });
    if(items.length === 0){
        container.innerHTML = `
        <p>Aucune plante ne correspond à votre recherche.`
    }
}



let form = document.querySelector("#rechercherInput");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let recherche = document.querySelector("#rechercher").value.toLowerCase();

    let resultat = plants.filter(plant =>
        plant.name.toLowerCase().includes(recherche)
    );

    afficherResultat(resultat);
});

