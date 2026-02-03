import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Hero } from '../models/hero.model';

@Injectable({
  providedIn: 'root'
})
export class HeroService {
  private heroes: Hero[] = [
    { id: 1, name: 'Dr. Nice' },
    { id: 2, name: 'Narco' },
    { id: 3, name: 'Bombasto' },
    { id: 4, name: 'Celeritas' },
    { id: 5, name: 'Magneta' },
    { id: 6, name: 'RubberMan' },
    { id: 7, name: 'Dynama' },
    { id: 8, name: 'Dr. IQ' },
    { id: 9, name: 'Magma' },
    { id: 10, name: 'Tornado' }
  ];

  getHeroes(): Observable<Hero[]> {
    return of(this.heroes);
  }

  getHeroById(id: number): Observable<Hero | undefined> {
    const hero = this.heroes.find(h => h.id === id);
    return of(hero);
  }

  updateHeroName(id: number, name: string): Observable<Hero | undefined> {
    const hero = this.heroes.find(h => h.id === id);
    if (hero) {
      hero.name = name;
    }
    return of(hero);
  }
}
