import { Component, Input } from '@angular/core';
import { Card } from '../../../core/models/card.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card-display',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bg-white border border-gray-300 p-4 rounded-lg shadow-md max-w-sm">
      <h3 class="text-lg font-bold">{{ card.title }}</h3>
      <p><strong>Type:</strong> {{ card.type }}</p>
      <p><strong>F Value:</strong> {{ card.fortitudeValue }}</p>
      <p><strong>D Value:</strong> {{ card.damageValue }}</p>
      <p *ngIf="card.stunValue"><strong>SV:</strong> {{ card.stunValue }}</p>
      <p>{{ card.cardText }}</p>
      <div *ngIf="card.effects">
        <h4>Effects:</h4>
        <ul>
          <li *ngFor="let effect of card.effects">{{ effect.mandatory ? 'Mandatory: ' : 'Optional: '}}{{ effect.description }}</li>
        </ul>
      </div>
    </div>
  `,
  styles: [`
    /* Add your styles here */
  `]
})
export class CardDisplayComponent {
  @Input() card!: Card;
}