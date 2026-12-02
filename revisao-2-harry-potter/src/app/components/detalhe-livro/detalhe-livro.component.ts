import { Component, Input } from '@angular/core';

import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';

/** Card com os detalhes (título, ano e capa) do livro selecionado. */
@Component({
  selector: 'app-detalhe-livro',
  templateUrl: './detalhe-livro.component.html',
  styleUrls: ['./detalhe-livro.component.scss'],
  standalone: false,
})
export class DetalheLivroComponent {

  @Input() livro!: Livro;

  constructor(private livrosService: LivrosService) {}

  get ano(): string {
    return this.livrosService.extrairAno(this.livro.releaseDate);
  }
}
