
    function zeigePreis() {

    let netto = 100;


    let mwstAlt = 0.16;
    let mwstNeu = 0.19;


    let bruttoAlt = netto * (1 + mwstAlt);
    let bruttoNeu = netto * (1 + mwstNeu);

    alert(
    "Preisberechnung:\n\n" +
    "Nettopreis: " + netto.toFixed(2) + " €\n\n" +
    "Bruttopreis (16% MwSt): " + bruttoAlt.toFixed(2) + " €\n" +
    "Bruttopreis (19% MwSt): " + bruttoNeu.toFixed(2) + " €"
    );
}
