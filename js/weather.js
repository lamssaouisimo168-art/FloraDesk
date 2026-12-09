
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const METEO_URL = "https://api.open-meteo.com/v1/forecast";

const formMeteo = document.querySelector("#searchCity");
const cityInput = document.querySelector("#cityInput");
const citySelect = document.querySelector("#citySelect");

async function chercherVille(nom) {
    const response = await fetch(`${GEO_URL}?name=${nom}&count=1`);
    const data = await response.json();

    if (!data.results) {
        throw new Error("Ville introuvable");
    }

    return data.results[0];
}

async function recupererMeteo(latitude, longitude) {
    const response = await fetch(`${METEO_URL}?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,precipitation,wind_speed_10m`);

    const data = await response.json();

    return data.current;
}

function afficherMeteo(ville, meteo) {
    document.querySelector("#meteoVille").textContent = ville.name;
    document.querySelector("#meteoTemp").textContent = meteo.temperature_2m + " °C";
    document.querySelector("#meteoVent").textContent = meteo.wind_speed_10m + " km/h";
    document.querySelector("#meteoPluie").textContent = meteo.precipitation + " mm";

    if (meteo.precipitation > 0) {
        document.querySelector("#meteoConseil").textContent = "Réduire l'arrosage";
    } else {
        document.querySelector("#meteoConseil").textContent = "Arrosage habituel";
    }

    document.querySelector("#meteoHint").classList.add("hidden");
    document.querySelector("#meteoError").classList.add("hidden");
    document.querySelector("#meteoResult").classList.remove("hidden");
}

async function changerMeteo(nomVille) {
    document.querySelector("#meteoLoader").classList.remove("hidden");
    document.querySelector("#meteoResult").classList.add("hidden");
    document.querySelector("#meteoError").classList.add("hidden");

    try {
        const ville = await chercherVille(nomVille);
        const meteo = await recupererMeteo(ville.latitude, ville.longitude);

        afficherMeteo(ville, meteo);

    } catch (error) {
        document.querySelector("#meteoError").textContent = error.message;
        document.querySelector("#meteoError").classList.remove("hidden");
    }

    document.querySelector("#meteoLoader").classList.add("hidden");
}

formMeteo.addEventListener("submit", function(e) {
    e.preventDefault();
    changerMeteo(cityInput.value);
});

citySelect.addEventListener("change", function() {
    if (citySelect.value !== "") {
        cityInput.value = citySelect.value;
        changerMeteo(citySelect.value);
    }
});
