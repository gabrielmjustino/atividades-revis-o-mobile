import { ChangeDetectorRef, Component } from '@angular/core';

import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  livros: Livro[] = [];

  constructor(
    private livrosService: LivrosService,
    private cdr: ChangeDetectorRef
  ) {}

  /** Disparado somente pelo clique no botão "Buscar Livros". */
  buscarLivros(): void {
    this.livrosService.buscarLivros().subscribe((dados) => {
      this.livros = dados;
      this.cdr.markForCheck(); // atualiza a tela com a resposta da API
    });
  }
}
