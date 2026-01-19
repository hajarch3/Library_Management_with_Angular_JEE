import { Component, inject, OnInit } from '@angular/core';
import { ILivre } from '../../models/ilivre';
import { Livre } from './livre/livre';
import { Metier } from '../services/metier';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-livres',
  imports: [Livre, CommonModule],
  templateUrl: './livres.html',
  styleUrl: './livres.scss',
  standalone: true,
})
export class Livres {
  livres: Array<ILivre> = [];
  messages: Array<string> = [];
  private metier = inject(Metier);
  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.metier.notification().subscribe((books) => (this.livres = books));
    this.metier.getBooksFromApi();
    this.metier.searchquery.subscribe((query: string) => {
      // this.metier.getBooksFromApi();
      if (query != '') {
        this.livres = this.livres.filter(
          (book: ILivre) =>
            book.title.toLowerCase().includes(query.toLowerCase()) ||
            book.author.toLowerCase().includes(query.toLowerCase())
        );
      }
    });
  }
  addLivreItem(livre: ILivre) {
    this.livres.unshift(livre);
  }
}
