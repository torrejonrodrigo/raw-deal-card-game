// src/app/core/services/game.service.ts (enhanced)

import { Injectable, inject } from '@angular/core';
import { Card, Player, GameState, SAMPLE_CARDS } from '../models/card.model';

@Injectable({
  providedIn: 'root'
})
export class GameService {
  gameState!: GameState;

  initializeGame(gameId: string, players: Player[]): void {
    this.gameState = {
      gameId,
      players,
      currentPlayerId: this.determineFirstPlayer(players),
      turnNumber: 1,
      phase: 'PreMatch',
      isGameOver: false
    };
    players.forEach(player => {
      player.fortitudeRating = 0;
      player.arsenalIndex = 0;
      player.hand = [];
      player.ringArea = [];
      player.ringsidePile = [];
      player.backstageArea = [];
      player.arsenal = this.createSampleArsenal();
    });
  }

  createSampleArsenal(): Card[] {
    return SAMPLE_CARDS.concat(SAMPLE_CARDS).concat(SAMPLE_CARDS); // 60 cards
  }

  determineFirstPlayer(players: Player[]): string {
    // Simplified: random first player
    return players[Math.floor(Math.random() * players.length)].id;
  }

  startTurn(): void {
    this.gameState.phase = 'Main';
    this.drawCard(this.gameState.currentPlayerId);
  }

  drawCard(playerId: string): Card | null {
    const player = this.getPlayer(playerId);
    if (this.gameState.isGameOver || player.arsenalIndex >= player.arsenal.length) return null;
    const card = player.arsenal[player.arsenalIndex];
    player.arsenalIndex++;
    player.hand.push(card);
    return card;
  }

  playCard(playerId: string, cardId: string): boolean {
    if (this.gameState.phase !== 'Main') return false;
    const player = this.getPlayer(playerId);
    const cardIndex = player.hand.findIndex(c => c.id === cardId);
    if (cardIndex === -1) return false;
    const card = player.hand[cardIndex];
    if (player.fortitudeRating < card.fortitudeValue) return false;

    player.hand.splice(cardIndex, 1);
    player.ringArea.push(card);
    player.fortitudeRating += card.damageValue;

    this.applyCardEffects(card, player);

    if (card.type === 'Maneuver') {
      this.handleDamageToOpponent(playerId, card.damageValue);
    }

    this.checkWinCondition();

    return true;
  }

  handleDamageToOpponent(playerId: string, damage: number): void {
    const opponentId = this.getOpponent(playerId);
    const opponent = this.getPlayer(opponentId);

    // Check for reversal in opponent's hand
    const reversal = opponent.hand.find(c => c.type === 'Reversal' && opponent.fortitudeRating >= c.fortitudeValue);
    if (reversal) {
      // Play reversal automatically for demo
      this.playReversal(opponentId, reversal.id);
    } else {
      this.takeDamage(opponentId, damage);
    }
  }

  playReversal(playerId: string, cardId: string): void {
    const player = this.getPlayer(playerId);
    const cardIndex = player.hand.findIndex(c => c.id === cardId);
    if (cardIndex === -1) return;
    const card = player.hand.splice(cardIndex, 1)[0];
    player.ringsidePile.push(card);
    // Reversal damage to attacker
    const opponentId = this.getOpponent(playerId);
    this.takeDamage(opponentId, card.damageValue);
  }

  takeDamage(playerId: string, damage: number): void {
    const player = this.getPlayer(playerId);
    for (let i = 0; i < damage; i++) {
      if (player.arsenalIndex < player.arsenal.length) {
        const overturned = player.arsenal[player.arsenalIndex++];
        player.ringsidePile.push(overturned);
      } else {
        this.endGame(playerId);
        break;
      }
    }
  }

  endTurn(): void {
    if (this.gameState.isGameOver) return;
    const currentIndex = this.gameState.players.findIndex(p => p.id === this.gameState.currentPlayerId);
    this.gameState.currentPlayerId = this.gameState.players[(currentIndex + 1) % this.gameState.players.length].id;
    this.gameState.turnNumber++;
    this.startTurn();
  }

  checkWinCondition(): void {
    this.gameState.players.forEach(player => {
      if (player.arsenalIndex >= player.arsenal.length) {
        this.endGame(player.id);
      }
    });
  }

  endGame(loserId: string): void {
    this.gameState.isGameOver = true;
    this.gameState.winner = this.getOpponent(loserId);
  }

  saveGame(): void {
    
  }

  loadGame(): void {
    
  }

  private getPlayer(playerId: string): Player {
    const player = this.gameState.players.find(p => p.id === playerId);
    if (!player) throw new Error('Player not found');
    return player;
  }

  private getOpponent(playerId: string): string {
    const idx = this.gameState.players.findIndex(p => p.id === playerId);
    return this.gameState.players[(idx + 1) % this.gameState.players.length].id;
  }

  private applyCardEffects(card: Card, player: Player): void {
    // Implement card effect logic here (e.g., overturn cards, special effects)
  }
}