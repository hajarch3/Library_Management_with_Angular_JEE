import { Component, inject } from '@angular/core';
import { Livres } from '../livres/livres';
import { ILivre } from '../../models/ilivre';
import { Metier } from '../services/metier';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  imports: [Livres],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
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
}
