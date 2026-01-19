import { Component, EventEmitter, Output } from '@angular/core';
import { ILivre } from '../../../models/ilivre';

@Component({
  selector: 'app-livre',
  imports: [],
  templateUrl: './livre.html',
  styleUrl: './livre.scss',
  standalone: true,
})
export class Livre {
  @Output()
  emitlivre = new EventEmitter<ILivre>();
  image: any = '';
  addImage(event: any) {
    var reader = new FileReader();
    reader.readAsDataURL(event.target.files[0]);
    reader.onload = () => {
      this.image = reader.result;
    };
  }

  addLivre(title: string, author: string, genre: string, publicationyear: string) {
    this.emitlivre.emit({
      id_book: 0,
      title: title,
      author: author,
      genre: genre,
      publicationyear: Number(publicationyear),
      statut: 'disponible',
      image: this.image,
    });
  }
}
