let apprenants = [];

fetch("promo.json")
    .then(reponse => reponse.json())

    .then(data => {

        apprenants = data.apprenants;

        const affichageSauvegarde =
            localStorage.getItem("affichage") || "liste";

        afficherApprenants(affichageSauvegarde);

        const radio = document.querySelector(
            `input[name="affichage"][value="${affichageSauvegarde}"]`
        );

        if (radio) {

            radio.checked = true;

        }

    })

    .catch(erreur => {

        console.error("Erreur :", erreur);

    });

function afficherApprenants(typeAffichage) {

    const liste =
        document.getElementById("liste-apprenants");

    liste.innerHTML = "";

    if (typeAffichage === "cartes") {

        liste.className = "row";

    }

    else {

        liste.className = "";

    }

    apprenants.forEach(apprenant => {

        if (typeAffichage === "cartes") {

            liste.innerHTML += `

                <div class="col-md-4 mb-4">

                    <div class="card h-100 text-center">

                        <div class="card-body">

                            <img src="${apprenant.avatar}"
                                 alt="${apprenant.prenom}"
                                 width="100"
                                 class="mb-3 rounded">

                            <h5>
                                ${apprenant.prenom}
                                ${apprenant.nom}
                            </h5>

                            <p>
                                ${apprenant.ville}
                            </p>

                        </div>

                    </div>

                </div>

            `;

        }

        else {

            liste.innerHTML += `

                <div class="card mb-3">

                    <div class="card-body">

                        <img src="${apprenant.avatar}"
                             alt="${apprenant.prenom}"
                             width="100"
                             class="mb-3 rounded">

                        <h5>
                            ${apprenant.prenom}
                            ${apprenant.nom}
                        </h5>

                        <p>

                            <strong>
                                Ville :
                            </strong>

                            ${apprenant.ville}

                        </p>

                        <p>
                            ${apprenant.anecdotes}
                        </p>

                    </div>

                </div>

            `;

        }

    });

}

const choixAffichage =
    document.querySelectorAll(
        'input[name="affichage"]'
    );

choixAffichage.forEach(radio => {

    radio.addEventListener("change", function () {

        afficherApprenants(this.value);

        localStorage.setItem(
            "affichage",
            this.value
        );

    });

});

const choixTheme =
    document.querySelectorAll(
        'input[name="theme"]'
    );

choixTheme.forEach(radio => {

    radio.addEventListener("change", function () {

        if (this.value === "sombre") {

            document.body.classList.add("sombre");

        }

        else {

            document.body.classList.remove("sombre");

        }

        localStorage.setItem(
            "theme",
            this.value
        );

    });

});

const themeSauvegarde =
    localStorage.getItem("theme");

if (themeSauvegarde === "sombre") {

    document.body.classList.add("sombre");

    document.querySelector(
        'input[value="sombre"]'
    ).checked = true;

}