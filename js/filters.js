// function triPar(items){
    
//  const resultat = items.sort((a, b) => a.price - b.price);
//

let triPrix= document.querySelector("#triPrix");
triPrix.addEventListener("change", ()=>{

    let result = [...plants];
if(triPrix.value === "croissant"){
    result.sort((a, b)=> a.price - b.price);
}


afficherResultat(result);
})


