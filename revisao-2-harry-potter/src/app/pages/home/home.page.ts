import { ChangeDetectorRef, Component, ElementRef, ViewChild } from '@angular/core';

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
  livroSelecionado: Livro | null = null;
  carregando = false;
  erro = '';

  @ViewChild('detalhe') detalhe?: ElementRef<HTMLElement>;

  constructor(
    private livrosService: LivrosService,
    private cdr: ChangeDetectorRef
  ) {}

  /** Disparado somente pelo clique no botão "Buscar Livros" (ou "Tentar novamente"). */
  buscarLivros(): void {
    this.carregando = true;
    this.erro = '';
    this.livros = [];
    this.livroSelecionado = null;

    this.livrosService.buscarLivros().subscribe({
      next: (dados) => {
        this.livros = dados;
        this.carregando = false;
        this.cdr.markForCheck(); // atualiza a tela com a resposta da API
      },
      error: () => {
        this.erro = 'Não foi possível carregar os livros. Verifique sua conexão e tente novamente.';
        this.carregando = false;
        this.cdr.markForCheck();
      }
    });
  }

  /** Guarda o livro tocado na lista; o card usa esta mesma referência. */
  selecionarLivro(livro: Livro): void {
    this.livroSelecionado = livro;

    // Rola a tela até o card para que ele fique visível em telas pequenas
    setTimeout(() => this.detalhe?.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }
}
