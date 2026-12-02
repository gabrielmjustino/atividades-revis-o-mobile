import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Livro } from '../../models/livro';
import { LivrosService } from '../../services/livros.service';

/** Exibe a lista de livros mostrando somente título e ano de publicação. */
@Component({
  selector: 'app-lista-livros',
  templateUrl: './lista-livros.component.html',
  styleUrls: ['./lista-livros.component.scss'],
  standalone: false,
})
export class ListaLivrosComponent {

  @Input() livros: Livro[] = [];
  @Input() selecionado: Livro | null = null;
  @Output() selecionar = new EventEmitter<Livro>();

  constructor(private livrosService: LivrosService) {}

  ano(livro: Livro): string {
    return this.livrosService.extrairAno(livro.releaseDate);
  }

  aoTocar(livro: Livro): void {
    this.selecionar.emit(livro);
  }
}
