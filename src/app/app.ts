import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule],
  template: `
    <nav class="p-4 bg-gray-200">
      <a routerLink="/lobby" class="mr-4">Lobby</a>
      <a routerLink="/deck-builder" class="mr-4">Deck Builder</a>
      <a routerLink="/game">Game</a>
    </nav>
    <router-outlet></router-outlet>
  `
})
export class App {
  protected title = 'raw-deal-card-game';
}


