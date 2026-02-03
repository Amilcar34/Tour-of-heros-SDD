import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Hero } from '../../models/hero.model';

@Component({
  selector: 'app-hero-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-detail.component.html',
  styleUrl: './hero-detail.component.scss'
})
export class HeroDetailComponent {
  @Input() hero: Hero | null = null;
  @Output() heroNameUpdated = new EventEmitter<{ id: number; name: string }>();

  onNameChange(newName: string): void {
    if (this.hero && newName.trim()) {
      this.heroNameUpdated.emit({ id: this.hero.id, name: newName.trim() });
    }
  }
}
