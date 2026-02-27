export enum Fagylaltfajta {
    Vanilia = 'Vanilia',
    Csokolade = 'Csokolade',
    Pisztacia = 'Pisztacia'
};

export interface Jegkrem {
    fajta: Fagylaltfajta;
    ar: number;
    mennyiseg: number;
};