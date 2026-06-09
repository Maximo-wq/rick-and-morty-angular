import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class RickmortyService {

  private http = inject(HttpClient);

  getCharacters(name: string = '') {

    let url = 'https://rickandmortyapi.com/api/character';

    if (name.trim()) {
      url += `/?name=${name}`;
    }

    return this.http.get(url);
  }
}
