
const category = document.getElementById("category");
const value = document.getElementById("value");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");
const error = document.getElementById("error");

// LES UNITÉS DISPONIBLES

const units = {
    length: {
        m: "Mètre",
        km: "Kilomètre",
        cm: "Centimètre",
        mm: "Millimètre"
    },

    mass: {
        kg: "Kilogramme",
        g: "Gramme",
        mg: "Milligramme",
        t: "Tonne"
    },

    temperature: {
        C: "Celsius",
        F: "Fahrenheit",
        K: "Kelvin"
    }
};

// REMPLIR LES LISTES

function updateUnits() {

    from.innerHTML = "";
    to.innerHTML = "";

    const selected = units[category.value];

    for (let unit in selected) {

        from.add(new Option(selected[unit], unit));
        to.add(new Option(selected[unit], unit));

    }

    if (to.options.length > 1) {
        to.selectedIndex = 1;
    }

    result.textContent = "---";
    error.textContent = "";
}

// CONVERSION DE TEMPÉRATURE

function temperatureConversion(number, a, b) {

    let celsius;

    if (a === "C") {
        celsius = number;
    }
    else if (a === "F") {
        celsius = (number - 32) * 5 / 9;
    }
    else {
        celsius = number - 273.15;
    }

    if (b === "C") {
        return celsius;
    }
    else if (b === "F") {
        return celsius * 9 / 5 + 32;
    }
    else {
        return celsius + 273.15;
    }
}

// FONCTION CONVERTIR

function convert() {

    error.textContent = "";

    if (value.value.trim() === "") {
        error.textContent = "Veuillez entrer une valeur.";
        result.textContent = "---";
        return;
    }

    const number = Number(value.value);
    let answer;

    if (!Number.isFinite(number)) {
        error.textContent = "Valeur incorrecte.";
        result.textContent = "---";
        return;
    }

    if (category.value === "length") {

        const factors = {
            m: 1,
            km: 1000,
            cm: 0.01,
            mm: 0.001
        };

        answer = number * factors[from.value] / factors[to.value];

    }

    else if (category.value === "mass") {

        const factors = {
            kg: 1,
            g: 0.001,
            mg: 0.000001,
            t: 1000
        };

        answer = number * factors[from.value] / factors[to.value];

    }

    else {

        answer = temperatureConversion(
            number,
            from.value,
            to.value
        );

        if (to.value === "K" && answer < 0) {
            error.textContent = "Température Kelvin impossible.";
            result.textContent = "---";
            return;
        }

    }

    result.textContent =
        Number(answer.toFixed(4)) + " " + to.value;
}

// INVERSER LES UNITÉS

document.getElementById("swap").addEventListener("click", function() {

    const temp = from.value;

    from.value = to.value;
    to.value = temp;

    if (value.value.trim() !== "") {
        convert();
    }

});

// ÉVÉNEMENTS

category.addEventListener("change", updateUnits);

document.getElementById("convert").addEventListener("click", convert);

value.addEventListener("input", function() {
    if (value.value.trim() !== "") {
        convert();
    }
});

from.addEventListener("change", convert);
to.addEventListener("change", convert);

// INITIALISATION

updateUnits();
