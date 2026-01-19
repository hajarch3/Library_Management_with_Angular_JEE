export interface ILivre {
  id_book: number;
  title: string;
  author: string;
  genre: string;
  publicationyear: number;
  statut: 'disponible' | 'emprunté';
  image: any;

}
