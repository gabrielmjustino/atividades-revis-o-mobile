import { Component } from '@angular/core';
import { Pokemon, PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-outro-pokemon',
  templateUrl: './outro-pokemon.page.html',
  styleUrls: ['./outro-pokemon.page.scss'],
  standalone: false,
})
export class OutroPokemonPage {

  // Dados próprios desta tela (independentes da Tela 1)
  pokemon: Pokemon | null = null;
  pesoKg = 0;

  constructor(private pokemonService: PokemonService) {}

  buscarOutroPokemon(): void {
    const id = this.pokemonService.sortearId();

    this.pokemonService.buscarPokemon(id).subscribe((dados) => {
      this.pokemon = dados;
      this.pesoKg = this.pokemonService.converterPesoParaKg(dados.weight);
    });
  }
}
