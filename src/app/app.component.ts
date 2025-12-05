import { Component } from '@angular/core';
import { TicTacToeComponent } from './components/tic-tac-toe/tic-tac-toe.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TicTacToeComponent],
  template: '<app-tic-tac-toe></app-tic-tac-toe>',
  styles: []
})
export class AppComponent {}
