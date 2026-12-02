import { Component } from '@angular/core';
import { Pokemon, PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  pokemon: Pokemon | null = null;
  pesoKg = 0;

  constructor(private pokemonService: PokemonService) {}

  buscarPokemon(): void {
    const id = this.pokemonService.sortearId();

    this.pokemonService.buscarPokemon(id).subscribe((dados) => {
      this.pokemon = dados;
      this.pesoKg = this.pokemonService.converterPesoParaKg(dados.weight);
    });
  }
}
