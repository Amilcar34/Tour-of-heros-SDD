import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroDetailComponent } from './hero-detail.component';
import { Hero } from '../../models/hero.model';

describe('HeroDetailComponent', () => {
  let component: HeroDetailComponent;
  let fixture: ComponentFixture<HeroDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeroDetailComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit hero name updated event', () => {
    const testHero: Hero = { id: 1, name: 'Test Hero' };
    component.hero = testHero;
    spyOn(component.heroNameUpdated, 'emit');
    
    component.onNameChange('Updated Name');
    
    expect(component.heroNameUpdated.emit).toHaveBeenCalledWith({ id: 1, name: 'Updated Name' });
  });

  it('should not emit event for empty name', () => {
    const testHero: Hero = { id: 1, name: 'Test Hero' };
    component.hero = testHero;
    spyOn(component.heroNameUpdated, 'emit');
    
    component.onNameChange('   ');
    
    expect(component.heroNameUpdated.emit).not.toHaveBeenCalled();
  });
});
