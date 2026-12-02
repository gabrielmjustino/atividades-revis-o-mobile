import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { OutroPokemonPage } from './outro-pokemon.page';

const routes: Routes = [
  {
    path: '',
    component: OutroPokemonPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OutroPokemonPageRoutingModule {}
