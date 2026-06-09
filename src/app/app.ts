import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RickmortyService } from './services/rickmorty';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  characters = signal<any[]>([]);
  searchText = '';

  private rickMortyService = inject(RickmortyService);

  constructor() {
    this.loadCharacters();
  }

  loadCharacters() {
    this.rickMortyService.getCharacters(this.searchText)
      .subscribe({
        next: (data: any) => {
          this.characters.set(data.results || []);
        },
        error: () => {
          this.characters.set([]);
        }
      });
  }
}
