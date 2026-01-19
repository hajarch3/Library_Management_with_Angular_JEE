import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom, Observable, Subject } from 'rxjs';
import { ILivre } from '../../models/ilivre';

@Injectable({
  providedIn: 'root',
})
export class Metier {
  apiUrl = 'https://gutendex.com/books?search=science';
  livres: ILivre[] = [];
  subject = new Subject<ILivre[]>();
  searchquery = new Subject<string>();

  constructor(private http: HttpClient) {}

  notification(): Observable<ILivre[]> {
    return this.subject.asObservable();
  }
  addSearchQuery(query: string) {
    this.searchquery.next(query);
  }
  getBooksFromApi() {
    this.http.get<any>(this.apiUrl).subscribe((data) => {
      this.livres = data.results.map((book: any) => ({
        id_book: book.id,
        title: book.title.length < 40 ? book.title : book.title.substr(0, 16) + '...',
        author: book.authors?.length ? book.authors[0].name : 'Auteur inconnu',
        genre: book.subjects[0],
        publicationyear:
          book.authors?.[0]?.death_year && parseInt(book.authors[0].death_year) > 10
            ? parseInt(book.authors[0].death_year) - 10
            : 0,
        statut: 'disponible',
        image: book.formats['image/jpeg'],
      }));
      this.subject.next(this.livres);
    });
  }

  // async getBooks(): Promise<ILivre[]> {
  //   try {
  //     const data: any = await firstValueFrom(this.http.get(this.apiUrl));
  //     data.results.forEach((book: any) => {
  //       return this.livres.push({
  //         id_book: book.id,
  //         title: book.title.length < 40 ? book.title : book.title.substr(0, 16) + '...',
  //         author: book.authors[0].name,
  //         genre: book.subjects[0],
  //         publicationyear:
  //           parseInt(book.authors[0].death_year) > 10 ? book.authors[0].death_year - 10 : 0,
  //         statut: 'disponible',
  //         image: book.formats['image/jpeg'],
  //       });
  //     });
  //   } catch (error) {}
  //   return this.livres;
  // }
}
