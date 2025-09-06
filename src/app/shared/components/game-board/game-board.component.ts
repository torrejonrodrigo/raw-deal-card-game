import { Component, OnInit } from '@angular/core';
import { GameService } from '../../../core/services/game.service';
import { CardDisplayComponent } from '../../../shared/components/card-display/card-display.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [CommonModule, CardDisplayComponent],
  template: `
    <div class="min-h-screen bg-gray-100 p-4">
      <h1 class="text-2xl font-bold">Raw Deal Game Board</h1>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <h2>Hand</h2>
          <app-card-display *ngFor="let card of player.hand" [card]="card" class="inline-block m-2"></app-card-display>
          <button (click)="drawCard()" class="bg-green-500 text-white px-4 py-2 rounded">Draw Card</button>
        </div>
        <div>
          <h2>Ring Area</h2>
          <app-card-display *ngFor="let card of player.ringArea" [card]="card" class="inline-block m-2"></app-card-display>
          <p>Fortitude Rating: {{ player.fortitudeRating }}</p>
        </div>
        <div>
          <h2>Ringside Pile</h2>
          <app-card-display *ngFor="let card of player.ringsidePile" [card]="card" class="inline-block m-2"></app-card-display>
        </div>
      </div>
    </div>
  `
})
export class GameBoardComponent implements OnInit {
  player!: any;  // Use your Player type here

  constructor(private gameService: GameService) {}

  ngOnInit(): void {
    // Initialize player here, after gameService is available
    this.player = this.gameService.gameState?.players[0] ?? {
      id: 'p1',
      name: 'Player1',
      hand: [],
      ringArea: [],
      ringsidePile: [],
      arsenal: [],
      backlashDeck: [],
      backstageArea: [],
      fortitudeRating: 0,
      arsenalIndex: 0
    };
  }

  drawCard() {
    this.gameService.drawCard(this.player.id);
  }
}