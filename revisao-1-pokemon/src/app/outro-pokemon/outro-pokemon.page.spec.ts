import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OutroPokemonPage } from './outro-pokemon.page';

describe('OutroPokemonPage', () => {
  let component: OutroPokemonPage;
  let fixture: ComponentFixture<OutroPokemonPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OutroPokemonPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
