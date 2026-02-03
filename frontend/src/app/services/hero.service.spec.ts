import { TestBed } from '@angular/core/testing';
import { HeroService } from './hero.service';
import { Hero } from '../models/hero.model';

describe('HeroService', () => {
  let service: HeroService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HeroService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return list of heroes', (done) => {
    service.getHeroes().subscribe(heroes => {
      expect(heroes.length).toBeGreaterThan(0);
      expect(heroes[0]).toHaveProperty('id');
      expect(heroes[0]).toHaveProperty('name');
      done();
    });
  });

  it('should return hero by id', (done) => {
    service.getHeroById(1).subscribe(hero => {
      expect(hero).toBeTruthy();
      expect(hero?.id).toBe(1);
      done();
    });
  });

  it('should update hero name', (done) => {
    const newName = 'Updated Hero';
    service.updateHeroName(1, newName).subscribe(hero => {
      expect(hero).toBeTruthy();
      expect(hero?.name).toBe(newName);
      done();
    });
  });
});
