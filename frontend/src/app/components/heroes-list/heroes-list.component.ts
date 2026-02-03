import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../../models/hero.model';
import { HeroService } from '../../services/hero.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-heroes-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './heroes-list.component.html',
  styleUrl: './heroes-list.component.scss'
})
export class HeroesListComponent {
  heroes$: Observable<Hero[]>;
  @Output() heroSelected = new EventEmitter<Hero>();

  constructor(private heroService: HeroService) {
    this.heroes$ = this.heroService.getHeroes();
  }

  selectHero(hero: Hero): void {
    this.heroSelected.emit(hero);
  }
}
