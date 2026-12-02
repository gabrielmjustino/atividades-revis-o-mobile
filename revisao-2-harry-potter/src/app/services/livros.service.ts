import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Livro } from '../models/livro';

@Injectable({
  providedIn: 'root'
})
export class LivrosService {

  private readonly apiUrl = 'https://potterapi-fedeperin.vercel.app/en/books';

  constructor(private http: HttpClient) {}

  /** Busca a lista de livros na PotterAPI. */
  buscarLivros(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.apiUrl);
  }

  /**
   * Extrai o ano de publicação do campo releaseDate.
   * A API retorna datas no formato "Mon D, AAAA" (ex.: "Jun 26, 1997"),
   * então o ano corresponde aos 4 últimos caracteres do texto.
   */
  extrairAno(releaseDate: string): string {
    return releaseDate.trim().slice(-4);
  }
}
