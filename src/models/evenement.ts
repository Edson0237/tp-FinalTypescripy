export class Evenement {
    constructor(
        public idE: number,
        public titre: string,
        public description: string,
        public date: Date,
        public lieu: string,
        public categorie: string,
        public capaciteMax: number,
        public participant: number = 0,
    ) { }

    estpasse(): boolean {
        return this.date < new Date();
    }

    estPlein(): boolean {
        return this.participant >= this.capaciteMax;
    }

    placesDisponibles(): number {
        return this.capaciteMax - this.participant;
    }
}