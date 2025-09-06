import { Component } from '@angular/core';
import { Card } from '../../../core/models/card.model';
import { CommonModule } from '@angular/common';
import { CardDisplayComponent } from '../../../shared/components/card-display/card-display.component';

@Component({
  selector: 'app-deck-builder',
  standalone: true,
  imports: [CommonModule, CardDisplayComponent],
  template: `
    <div class="min-h-screen bg-gray-100 p-6">
      <h1 class="text-3xl font-bold mb-6">Deck Builder</h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Available Cards -->
        <section>
          <h2 class="text-xl font-semibold mb-4">Available Cards</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-auto border p-4 rounded bg-white">
            <div *ngFor="let card of sampleCards" class="cursor-pointer hover:shadow-lg transition-shadow"
                 (click)="addToDeck(card)">
              <app-card-display [card]="card"></app-card-display>
              <p class="text-center mt-1 text-sm text-gray-600">Click to add</p>
            </div>
          </div>
        </section>

        <!-- Your Deck -->
        <section>
          <h2 class="text-xl font-semibold mb-4">Your Deck ({{ deck.length }}/60)</h2>
          <div *ngIf="deck.length === 0" class="text-gray-500 italic">No cards added yet.</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-auto border p-4 rounded bg-white">
            <div *ngFor="let card of deck; let i = index" class="relative">
              <app-card-display [card]="card"></app-card-display>
              <button (click)="removeFromDeck(i)"
                      class="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-700"
                      aria-label="Remove card">
                &times;
              </button>
            </div>
          </div>
        </section>
      </div>

      <div class="mt-6">
        <button (click)="saveDeck()" 
                [disabled]="deck.length === 0"
                class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
          Save Deck
        </button>
      </div>

      <div *ngIf="message" class="mt-4 text-center text-red-600 font-semibold">
        {{ message }}
      </div>
    </div>
  `
})
export class DeckBuilderComponent {
  sampleCards: Card[] = [
    {
      id: 'kick',
      title: 'Kick',
      type: 'Maneuver',
      fortitudeValue: 0,
      damageValue: 3,
      cardText: 'A basic kick maneuver.'
    },
    {
      id: 'brass-nuks-shot',
      title: "Brass 'Nuks' Shot",
      type: 'Maneuver',
      fortitudeValue: 3,
      damageValue: 5,
      cardText: 'A powerful shot.'
    },
    {
      id: 'elbow-to-face',
      title: 'Elbow to the Face',
      type: 'Reversal',
      fortitudeValue: 0,
      damageValue: 2,
      cardText: 'Can reverse maneuvers with 7D or less damage.'
    },
    {
      id: 'wheelbarrow-slam',
      title: 'Wheelbarrow Slam',
      type: 'Maneuver',
      fortitudeValue: 0,
      damageValue: 3,
      cardText: 'Overturn 1 card when successfully played.'
    },
    // Add more sample cards as needed
  ];

  deck: Card[] = [];
  message = '';

  addToDeck(card: Card): void {
    if (this.deck.length >= 60) {
      this.message = 'Deck cannot have more than 60 cards.';
      return;
    }

    const count = this.deck.filter(c => c.id === card.id).length;
    if (count >= 3) {
      this.message = `You can only have up to 3 copies of "${card.title}".`;
      return;
    }

    this.deck.push(card);
    this.message = '';
  }

  removeFromDeck(index: number): void {
    this.deck.splice(index, 1);
    this.message = '';
  }

  saveDeck(): void {
    // Implement saving logic here (e.g., to Firestore or localStorage)
    alert(`Deck saved with ${this.deck.length} cards!`);
  }
}