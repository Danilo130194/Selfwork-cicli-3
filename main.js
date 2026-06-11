let scelta;

do{
    scelta = Nunber(prompt(`Seleziona una bevanda: 1. Acqua, 2 Coca Cola ,3 aranciata`
    ));

    switch (scelta) {
        case 1:
            console.log(`E' stata selezionata l'acqua`);
            break;
        case 2:
            console.log(`E' stata selezionata coca cola`);
            break;
        case 3:
            console.log(`E' stata selezionata aranciata`);
            break;
        default:
            console.log("Scelta non valida. Riprova.");
        }

   
}while(scelta < 1 || scelta > 3)