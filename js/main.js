
async function afficherplants(){
    const response = await fetch('./plants.json')
    const data = await response.json();
    const plants =  data.plants;
console.log(data.plants);
    const container = document.getElementById("plants-container");
    plants.forEach( plant =>{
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

    </div>
`;

})
}

 afficherplants()













