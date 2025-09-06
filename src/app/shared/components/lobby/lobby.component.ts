import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lobby',
  standalone: true,
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gray-100">
      <div class="bg-white p-8 rounded shadow-md">
        <h1 class="text-2xl font-bold mb-4">Raw Deal Lobby</h1>
        <button (click)="createGame()" class="bg-blue-500 text-white px-4 py-2 rounded">Create Game</button>
      </div>
    </div>
  `
})
export class LobbyComponent {
  constructor(private router: Router) {}

  createGame() {
    this.router.navigate(['/game']);
  }
}