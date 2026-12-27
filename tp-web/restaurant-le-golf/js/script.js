
// MENU 

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", function() {
    nav.classList.toggle("open");
});

// FERMER LE MENU APRÈS UN CLIC

const links = document.querySelectorAll("nav a");

links.forEach(function(link) {
    link.addEventListener("click", function() {
        nav.classList.remove("open");
    });
});

// FORMULAIRE DE RESERVATION

const form = document.getElementById("reservation-form");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const date = document.getElementById("date").value;
    const personnes = document.getElementById("personnes").value;

    const message = document.getElementById("message");

    if (nom === "" || date === "" || personnes === "") {
        message.textContent = "Veuillez remplir tous les champs.";
        message.style.color = "red";
    }
    else {
        const today = new Date().toISOString().split("T")[0];

        if (date < today) {
            message.textContent = "Veuillez choisir une date valide.";
            message.style.color = "red";
        }
        else {
            message.textContent =
                "Merci " + nom + " ! Votre demande de réservation est enregistrée.";

            message.style.color = "green";

            form.reset();
        }
    }

});
