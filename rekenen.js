const eenheden = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
const metersPerEenheid = [0.001, 0.01, 0.1, 1, 10, 100, 1000];

let getal;
let eenheidVan;
let eenheidNaar;
let goedAntwoord;

function kiesDimensie() {
    document.getElementById("opgaveBlok").classList.remove("d-none");
    nieuweOpgave();
}

function nieuweOpgave() {
    const vanIndex = Math.floor(Math.random() * eenheden.length);
    let naarIndex = Math.floor(Math.random() * eenheden.length);

    while (naarIndex === vanIndex) {
        naarIndex = Math.floor(Math.random() * eenheden.length);
    }

    getal = Math.floor(Math.random() * 100) + 1;
    eenheidVan = eenheden[vanIndex];
    eenheidNaar = eenheden[naarIndex];

    goedAntwoord =
        getal * metersPerEenheid[vanIndex] / metersPerEenheid[naarIndex];

    document.getElementById("opgaveTekst").textContent =
        getal + " " + eenheidVan + " = ? " + eenheidNaar;

    document.getElementById("antwoordVeld").value = "";
    document.getElementById("feedback").textContent = "";
}

function controleer() {
    const antwoord = Number(
        document.getElementById("antwoordVeld").value.replace(",", ".")
    );

    const feedback = document.getElementById("feedback");
    const lijst = document.getElementById("resultatenLijst");

    if (document.getElementById("antwoordVeld").value === "") {
        feedback.textContent = "Vul eerst je antwoord in.";
        return;
    }

    const goed = Math.abs(antwoord - goedAntwoord) < 0.001;
    const resultaat = document.createElement("li");

    if (goed) {
        feedback.textContent = "Goed gedaan!";
        resultaat.textContent = getal + " " + eenheidVan + " naar " +
            eenheidNaar + ": goed";
        resultaat.className = "list-group-item list-group-item-success";
    } else {
        feedback.textContent = "Dat antwoord is fout.";
        resultaat.textContent = getal + " " + eenheidVan + " naar " +
            eenheidNaar + ": fout (jouw antwoord: " + antwoord + ")";
        resultaat.className = "list-group-item list-group-item-danger";
    }

    lijst.prepend(resultaat);
    nieuweOpgave();
}