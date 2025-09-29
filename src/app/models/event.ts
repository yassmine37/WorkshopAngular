export interface Event {
    id : number;
    titre:string;
    description:string;
    date:Date;
    lieu:string;
    prix:number;
    imageUrl:string;
    organisateurId: number;
    nbplaces:number;
    nbrLike:number;
}
