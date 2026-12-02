import { ChangeDetectorRef, Component } from '@angular/core';
import { Pokemon, PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: false,
})
export class HomePage {

  pokemon: Pokemon | null = null;
  pesoKg = 0;
  carregando = false;
  erro = '';

  constructor(
    private pokemonService: PokemonService,
    private cdr: ChangeDetectorRef
  ) {}

  buscarPokemon(): void {
    const id = this.pokemonService.sortearId();

    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemon(id).subscribe({
      next: (dados) => {
        this.pokemon = dados;
        this.pesoKg = this.pokemonService.converterPesoParaKg(dados.weight);
        this.carregando = false;
        this.cdr.markForCheck(); // atualiza a tela com a resposta da API
      },
      error: () => {
        this.erro = 'Não foi possível carregar o Pokémon. Verifique sua conexão e tente novamente.';
        this.carregando = false;
        this.cdr.markForCheck(); // atualiza a tela com a resposta da API
      }
    });
  }
}
