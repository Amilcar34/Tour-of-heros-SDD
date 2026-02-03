import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroesListComponent } from './heroes-list.component';
import { HeroService } from '../../services/hero.service';
import { of } from 'rxjs';
import { Hero } from '../../models/hero.model';

describe('HeroesListComponent', () => {
  let component: HeroesListComponent;
  let fixture: ComponentFixture<HeroesListComponent>;
  let heroServiceSpy: jasmine.SpyObj<HeroService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('HeroService', ['getHeroes']);
    
    await TestBed.configureTestingModule({
      imports: [HeroesListComponent],
      providers: [
        { provide: HeroService, useValue: spy }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroesListComponent);
    component = fixture.componentInstance;
    heroServiceSpy = TestBed.inject(HeroService) as jasmine.SpyObj<HeroService>;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit hero when selected', () => {
    const testHero: Hero = { id: 1, name: 'Test Hero' };
    spyOn(component.heroSelected, 'emit');
    
    component.selectHero(testHero);
    
    expect(component.heroSelected.emit).toHaveBeenCalledWith(testHero);
  });
});
