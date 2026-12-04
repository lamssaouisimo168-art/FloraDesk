
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const METEO_URL = "https://api.open-meteo.com/v1/forecast";

const formMeteo = document.querySelector("#searchCity");
const cityInput = document.querySelector("#cityInput");
const citySelect = document.querySelector("#citySelect");

const meteoHint = document.querySelector("#meteoHint");
const meteoLoader = document.querySelector("#meteoLoader");
const meteoError = document.querySelector("#meteoError");
const meteoResult = document.querySelector("#meteoResult");

const regexVille = /^[A-Za-zÀ-ÿ\s'-]{2,40}$/;

function afficherEtatMeteo(etat, message = "") {
    meteoHint.classList.toggle("hidden", etat !== "vide");
    meteoLoader.classList.toggle("hidden", etat !== "chargement");
    meteoError.classList.toggle("hidden", etat !== "erreur");
    meteoResult.classList.toggle("hidden", etat !== "resultat");
    if (etat === "erreur") meteoError.textContent = message;
}

async function chercherVille(nom) {
    const response = await fetch(`${GEO_URL}?name=${encodeURIComponent(nom)}&count=1&language=fr`);
    if (!response.ok) throw new Error("Service de recherche indisponible.");

    const data = await response.json();
    if (!data.results || data.results.length === 0) throw new Error(`Ville introuvable : "${nom}".`);

    return data.results[0];
}

async function recupererMeteo(latitude, longitude) {
    const response = await fetch(`${METEO_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m`);
    if (!response.ok) throw new Error("Impossible de récupérer la météo.");

    const data = await response.json();
    return data.current;
}

function genererConseil(meteo) {
    if (meteo.precipitation > 0) return "Risque de pluie : réduire l'arrosage extérieur.";
    if (meteo.temperature_2m >= 35) return "Forte chaleur : surveiller l'hydratation des plantes.";
    if (meteo.temperature_2m <= 5) return "Risque de froid : protéger les plantes fragiles.";
    if (meteo.wind_speed_10m >= 40) return "Vent fort : mettre les plantes fragiles à l'abri.";
    return "Conditions normales : arrosage habituel.";
}

function afficherMeteo(ville, meteo) {
    document.querySelector("#meteoVille").textContent = `${ville.name}${ville.country ? ", " + ville.country : ""}`;
    document.querySelector("#meteoTemp").textContent = `${meteo.temperature_2m} °C`;
    document.querySelector("#meteoVent").textContent = `${meteo.wind_speed_10m} km/h`;
    document.querySelector("#meteoPluie").textContent = `${meteo.precipitation} mm`;
    document.querySelector("#meteoConseil").textContent = genererConseil(meteo);
}

async function changemeteo(nomVille) {
    if (!regexVille.test(nomVille)) {
        afficherEtatMeteo("erreur", "Nom de ville invalide (lettres uniquement, 2 à 40 caractères).");
        return;
    }

    afficherEtatMeteo("chargement");

    try {
        const ville = await chercherVille(nomVille);
        const meteo = await recupererMeteo(ville.latitude, ville.longitude);
        afficherMeteo(ville, meteo);
        afficherEtatMeteo("resultat");
    } catch (error) {
        afficherEtatMeteo("erreur", error instanceof TypeError ? "Erreur réseau : vérifiez votre connexion internet." : error.message);
        console.log(error);
    }
}

formMeteo.addEventListener("submit", (e) => {
    e.preventDefault();
    citySelect.value = "";
    changemeteo(cityInput.value.trim());
});

citySelect.addEventListener("change", () => {
    if (citySelect.value === "") return;
    cityInput.value = citySelect.value;
    changemeteo(citySelect.value);
});
