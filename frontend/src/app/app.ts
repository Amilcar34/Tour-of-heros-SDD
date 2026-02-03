import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeroesListComponent } from './components/heroes-list/heroes-list.component';
import { HeroDetailComponent } from './components/hero-detail/hero-detail.component';
import { HeroFacadeService } from './services/hero-facade.service';
import { Observable } from 'rxjs';
import { Hero } from './models/hero.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HeroesListComponent, HeroDetailComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class AppComponent {
  title = 'Tour of Heroes';
  selectedHero$: Observable<Hero | null>;

  constructor(private heroFacade: HeroFacadeService) {
    this.selectedHero$ = this.heroFacade.selectedHero$;
  }

  onHeroSelected(hero: Hero): void {
    this.heroFacade.selectHero(hero);
  }

  onHeroNameUpdated(update: { id: number; name: string }): void {
    this.heroFacade.updateHeroName(update.id, update.name);
  }
}
