// ========================================
// 1. MENU MOBILE
// ========================================

const boutonMenu = document.getElementById("menu-btn");
const menuMobile = document.getElementById("mobile-menu");

if (boutonMenu && menuMobile) {

    boutonMenu.addEventListener("click", function () {

        menuMobile.classList.toggle("hidden");

        const menuOuvert = !menuMobile.classList.contains("hidden");

        boutonMenu.setAttribute("aria-expanded", menuOuvert);

        boutonMenu.setAttribute(
            "aria-label",
            menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
        );

        boutonMenu.textContent = menuOuvert ? "✕" : "☰";

    });


    // Fermer le menu après avoir cliqué sur un lien

    const liensMenu = menuMobile.querySelectorAll(".mobile-link");

    liensMenu.forEach(function (lien) {

        lien.addEventListener("click", function () {

            menuMobile.classList.add("hidden");

            boutonMenu.setAttribute("aria-expanded", "false");

            boutonMenu.setAttribute("aria-label", "Ouvrir le menu");

            boutonMenu.textContent = "☰";

        });

    });

}
// ========================================
// 2. ANIMATIONS AU SCROLL
// ========================================

const elementsAnimes = document.querySelectorAll(".animate-scroll");

if ("IntersectionObserver" in window) {

    const observateur = new IntersectionObserver(function (entrees) {

        entrees.forEach(function (entree) {

            if (entree.isIntersecting) {

                entree.target.classList.add("visible");

                observateur.unobserve(entree.target);

            }

        });

    }, {
        threshold: 0.15
    });

    elementsAnimes.forEach(function (element) {

        observateur.observe(element);

    });

} else {

    elementsAnimes.forEach(function (element) {

        element.classList.add("visible");

    });

}


// ========================================
// 3. BOUTON RETOUR EN HAUT
// ========================================

const boutonHaut = document.getElementById("back-to-top");

if (boutonHaut) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            boutonHaut.classList.remove("hidden");

        } else {

            boutonHaut.classList.add("hidden");

        }

    });


    boutonHaut.addEventListener("click", function () {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}


// ========================================
// 4. FORMULAIRE DE CONTACT
// ========================================

const formulaire = document.getElementById("contact-form");

if (formulaire) {

    formulaire.addEventListener("submit", function (event) {

        event.preventDefault();

        const nom = document.getElementById("nom");

        const email = document.getElementById("email");

        const sujet = document.getElementById("sujet");

        const message = document.getElementById("message");


        // Vérifier que les champs existent

        if (!nom || !email || !sujet || !message) {

            return;

        }


        // Récupérer les valeurs

        const nomValue = nom.value.trim();

        const emailValue = email.value.trim();

        const sujetValue = sujet.value.trim();

        const messageValue = message.value.trim();


        // Vérifier les champs vides

        if (
            nomValue === "" ||
            emailValue === "" ||
            sujetValue === "" ||
            messageValue === ""
        ) {

            alert("Veuillez remplir tous les champs.");

            return;

        }
        // Vérifier le format de l'email

        const expressionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!expressionEmail.test(emailValue)) {

            alert("Veuillez saisir une adresse email valide.");

            return;

        }

        // Préparer le message

        const emailDestinataire = "abhkarima091@gmail.com";

        const corpsMessage =
            "Nom : " + nomValue + "\n" +
            "Email : " + emailValue + "\n\n" +
            messageValue;


        const lienEmail =
            "mailto:" + emailDestinataire +
            "?subject=" + encodeURIComponent(sujetValue) +
            "&body=" + encodeURIComponent(corpsMessage);


        // Ouvrir l'application email

        window.location.href = lienEmail;

    });

}
// ========================================
// 5. ANNÉE AUTOMATIQUE DANS LE FOOTER
// ========================================

const anneeActuelle = document.getElementById("current-year");

if (anneeActuelle) {

    anneeActuelle.textContent = new Date().getFullYear();

}