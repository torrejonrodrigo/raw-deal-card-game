import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'lobby',
    loadComponent: () => import('./shared/components/lobby/lobby.component').then(m => m.LobbyComponent)
  },
  {
    path: 'deck-builder',
    loadComponent: () => import('./shared/components/deck-builder/deck-builder.component').then(m => m.DeckBuilderComponent)
  },
  {
    path: 'game',
    loadComponent: () => import('./shared/components/game-board/game-board.component').then(m => m.GameBoardComponent)
  },
  { path: '', redirectTo: 'lobby', pathMatch: 'full' }
];
