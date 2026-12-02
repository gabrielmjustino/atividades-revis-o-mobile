import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';

import { ListaLivrosComponent } from './lista-livros/lista-livros.component';

/** Módulo que declara e exporta os componentes reutilizáveis da aplicação. */
@NgModule({
  imports: [CommonModule, IonicModule],
  declarations: [ListaLivrosComponent],
  exports: [ListaLivrosComponent],
})
export class ComponentsModule {}
