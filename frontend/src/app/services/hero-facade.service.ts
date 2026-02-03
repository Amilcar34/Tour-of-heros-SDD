import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Hero } from '../models/hero.model';
import { HeroService } from './hero.service';

@Injectable({
  providedIn: 'root'
})
export class HeroFacadeService {
  private selectedHeroSubject = new BehaviorSubject<Hero | null>(null);
  selectedHero$ = this.selectedHeroSubject.asObservable();

  constructor(private heroService: HeroService) {}

  getHeroes(): Observable<Hero[]> {
    return this.heroService.getHeroes();
  }

  selectHero(hero: Hero): void {
    this.selectedHeroSubject.next(hero);
  }

  updateHeroName(id: number, name: string): void {
    this.heroService.updateHeroName(id, name).subscribe(updatedHero => {
      if (updatedHero) {
        this.selectedHeroSubject.next(updatedHero);
      }
    });
  }
}
