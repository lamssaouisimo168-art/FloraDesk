let triPrix = document.querySelector("#triPrix");

triPrix.addEventListener("change", ()=>{

    let result = [...plants];

    if(triPrix.value === "croissant"){
        result.sort((a,b)=>a.price - b.price);
    }

    if(triPrix.value === "decroissant"){
        result.sort((a,b)=>b.price - a.price);
    }

    if(triPrix.value === "quantite"){
        result.sort((a,b)=>b.quantity - a.quantity);
    }

    if(triPrix.value === "nom"){
        result.sort((a,b)=>a.name.localeCompare(b.name));
    }

    afficherResultat(result);
});



let filterCategory = document.querySelector("#filterCategory");

filterCategory.addEventListener("change", ()=>{

    let result = [...plants];

    if(filterCategory.value !== ""){
        result = result.filter(plant =>
            plant.category === filterCategory.value
        );
    }

    afficherResultat(result);

});

