export class Evenement {
    constructor(idE, titre, description, date, lieu, categorie, capaciteMax, participant = 0) {
        this.idE = idE;
        this.titre = titre;
        this.description = description;
        this.date = date;
        this.lieu = lieu;
        this.categorie = categorie;
        this.capaciteMax = capaciteMax;
        this.participant = participant;
    }
    estpasse() {
        return this.date < new Date();
    }
    estPlein() {
        return this.participant >= this.capaciteMax;
    }
    placesDisponibles() {
        return this.capaciteMax - this.participant;
    }
}
