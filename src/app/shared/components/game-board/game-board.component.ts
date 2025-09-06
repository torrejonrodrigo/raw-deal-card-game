// src/app/features/game-play/game-board/game-board.component.ts (enhanced)

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GameService } from '../../../core/services/game.service';
import { CardDisplayComponent } from '../../../shared/components/card-display/card-display.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-board',
  standalone: true,
  imports: [CommonModule, CardDisplayComponent],
  template: `
    <div class="min-h-screen bg-gray-100 p-4 max-w-7xl mx-auto">
      <h1 class="text-3xl font-bold mb-4">Raw Deal - Turn {{ gameService.gameState.turnNumber }}</h1>
      <p>Phase: {{ gameService.gameState.phase }}</p>
      <p>Current Player: {{ getCurrentPlayer().name }}</p>

      <section class="mb-6">
        <h2 class="text-xl font-semibold mb-2">Your Hand</h2>
        <button (click)="drawCard()" class="bg-green-600 text-white px-4 py-2 rounded mb-2">Draw Card</button>
        <div class="grid grid-cols-1 sm:grid-cols-5 gap-4 max-h-48 overflow-auto">
          <div *ngFor="let card of getCurrentPlayer().hand" class="cursor-pointer" (click)="playCard(card.id)">
            <app-card-display [card]="card"></app-card-display>
          </div>
        </div>
      </section>

      <section class="mb-6">
        <h2 class="text-xl font-semibold mb-2">Ring Area (Fortitude: {{ getCurrentPlayer().fortitudeRating }})</h2>
        <div class="grid grid-cols-1 sm:grid-cols-5 gap-4">
          <app-card-display *ngFor="let card of getCurrentPlayer().ringArea" [card]="card"></app-card-display>
        </div>
      </section>

      <section class="mb-6">
        <h2 class="text-xl font-semibold mb-2">Ringside Pile ({{ getCurrentPlayer().ringsidePile.length }})</h2>
        <div class="grid grid-cols-1 sm:grid-cols-5 gap-4 max-h-32 overflow-auto">
          <app-card-display *ngFor="let card of getCurrentPlayer().ringsidePile" [card]="card"></app-card-display>
        </div>
      </section>

      <section class="mb-6 border p-4 rounded bg-red-100">
        <h2 class="text-xl font-semibold mb-2">Opponent: {{ getOpponent().name }}</h2>
        <p>Fortitude: {{ getOpponent().fortitudeRating }}</p>
        <p>Ringside Cards: {{ getOpponent().ringsidePile.length }}</p>
        <p>Arsenal Left: {{ getOpponent().arsenal.length - getOpponent().arsenalIndex }}</p>
      </section>

      <div class="flex space-x-4">
        <button (click)="endTurn()" class="bg-purple-600 text-white px-4 py-2 rounded">End Turn</button>
        <button (click)="saveGame()" class="bg-gray-600 text-white px-4 py-2 rounded">Save Game</button>
      </div>

      <div *ngIf="gameService.gameState.isGameOver" class="mt-6 text-center text-2xl font-bold text-green-700">
        Game Over! Winner: {{ getWinner()?.name }}
      </div>
    </div>
  `
})
export class GameBoardComponent implements OnInit {
  private gameId = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public gameService: GameService
  ) {}

  ngOnInit(): void {
    /*
    this.gameId = this.route.snapshot.paramMap.get('gameId')!;
    if (!this.gameService.gameState || this.gameService.gameState.gameId !== this.gameId) {
      // Load game from Firestore or redirect to lobby
      this.gameService.loadGame(this.gameId).then(state => {
        if (state) {
          this.gameService.gameState = state;
        } else {
          this.router.navigate(['/lobby']);
        }
      });
    }
      */
  }

  getCurrentPlayer() {
    return this.gameService.gameState.players.find(p => p.id === this.gameService.gameState.currentPlayerId)!;
  }

  getOpponent() {
    const currentIndex = this.gameService.gameState.players.findIndex(p => p.id === this.getCurrentPlayer().id);
    return this.gameService.gameState.players[(currentIndex + 1) % this.gameService.gameState.players.length];
  }

  drawCard() {
    this.gameService.drawCard(this.getCurrentPlayer().id);
  }

  playCard(cardId: string) {
    this.gameService.playCard(this.getCurrentPlayer().id, cardId);
  }

  endTurn() {
    this.gameService.endTurn();
  }

  saveGame() {
    this.gameService.saveGame();
  }

  getWinner() {
    return this.gameService.gameState.players.find(p => p.id === this.gameService.gameState.winner);
  }
}