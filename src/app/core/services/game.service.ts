import { Injectable, inject } from '@angular/core';
import { Card, Player, GameState } from '../models/card.model';


@Injectable({
  providedIn: 'root'
})
export class GameService {

  gameState!: GameState;

  initializeGame(gameId: number, players: Player[]): void {
    this.gameState = {
      gameId,
      players,
      currentPlayerId: this.determineFirstPlayer(players),
      turnNumber: 1,
      phase: 'PreMatch'
    };
    players.forEach(player => {
      player.fortitudeRating = 0;
      player.arsenalIndex = 0;
      player.hand = [];
      player.ringArea = [];
      player.ringsidePile = [];
      player.backstageArea = [];
    });
  }

  determineFirstPlayer(players: Player[]): string {
    let maxValue = -1;
    let candidates: string[] = [];
    players.forEach(p => {
      const sv = 5; // Placeholder for superstar value
      if (sv > maxValue) {
        maxValue = sv;
        candidates = [p.id];
      } else if (sv === maxValue) {
        candidates.push(p.id);
      }
    });
    return candidates[Math.floor(Math.random() * candidates.length)];
  }

  drawCard(playerId: string): Card | null {
    const player = this.getPlayer(playerId);
    if (player.arsenalIndex >= player.arsenal.length) return null;
    const card = player.arsenal[player.arsenalIndex];
    player.arsenalIndex++;
    player.hand.push(card);
    return card;
  }

  playCard(playerId: string, cardId: string): boolean {
    const player = this.getPlayer(playerId);
    const cardIndex = player.hand.findIndex(c => c.id === cardId);
    if (cardIndex === -1 || player.fortitudeRating < player.hand[cardIndex].fortitudeValue) return false;

    const card = player.hand.splice(cardIndex, 1)[0];
    player.ringArea.push(card);
    player.fortitudeRating += card.damageValue;

    // Apply card effects here if needed
    this.applyCardEffects(card, player);
    return true;
  }

  takeDamage(playerId: string, damage: number): void {
    const player = this.getPlayer(playerId);
    for (let i = 0; i < damage; i++) {
      if (player.arsenalIndex < player.arsenal.length) {
        const overturned = player.arsenal[player.arsenalIndex++];
        player.ringsidePile.push(overturned);
      } else {
        console.log(`${player.name} loses!`);
      }
    }
  }

  applyCardEffects(card: Card, player: Player): void {
    // Implement card effect logic here
  }

  nextTurn(): void {
    const currentIndex = this.gameState.players.findIndex(p => p.id === this.gameState.currentPlayerId);
    this.gameState.currentPlayerId = this.gameState.players[(currentIndex + 1) % this.gameState.players.length].id;
    this.gameState.turnNumber++;
  }

  saveGame(): void {
 
  }

  private getPlayer(playerId: string): Player {
    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player) throw new Error('Player not found');
    return player;
  }
}
