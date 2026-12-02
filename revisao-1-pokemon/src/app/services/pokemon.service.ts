import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

/** Campos da resposta da PokéAPI utilizados pelo aplicativo. */
export interface Pokemon {
  id: number;
  name: string;
  weight: number; // peso em hectogramas
  sprites: {
    front_default: string | null;
  };
}

@Injectable({
  providedIn: 'root'
})
export class PokemonService {

  private readonly apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  /** Sorteia um número inteiro entre 1 e 100 (inclusive). */
  sortearId(): number {
    return Math.floor(Math.random() * 100) + 1;
  }

  /** Consulta um Pokémon pelo ID na PokéAPI. */
  buscarPokemon(id: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.apiUrl}/${id}`);
  }

  /** Converte o peso de hectogramas para quilogramas. */
  converterPesoParaKg(pesoHectogramas: number): number {
    return pesoHectogramas / 10;
  }
}
