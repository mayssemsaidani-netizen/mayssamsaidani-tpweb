
// MODE SOMBRE 

const themeButton = document.getElementById("theme");

themeButton.addEventListener("click", function() {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀";
    }
    else {
        themeButton.textContent = "☾";
    }

});

// RETOUR EN HAUT

const topButton = document.getElementById("top");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topButton.classList.add("show");
    }
    else {
        topButton.classList.remove("show");
    }

});

topButton.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// FORMULAIRE DE CONTACT

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const feedback = document.getElementById("feedback");

    if (name === "" || email === "" || message === "") {

        feedback.textContent = "Veuillez remplir tous les champs.";
        feedback.style.color = "red";

    }

    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        feedback.textContent = "Adresse email invalide.";
        feedback.style.color = "red";

    }

    else {

        feedback.textContent = "Merci ! Le formulaire est valide.";
        feedback.style.color = "green";

        contactForm.reset();

    }

});
