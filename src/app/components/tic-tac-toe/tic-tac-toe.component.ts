import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule, AsyncPipe } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TicTacToeService, Cell } from '../../services/tic-tac-toe.service';

@Component({
  selector: 'app-tic-tac-toe',
  standalone: true, 
  imports: [
    CommonModule,
    AsyncPipe,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './tic-tac-toe.component.html',
  styleUrls: ['./tic-tac-toe.component.scss']
})
// Нужные зависимости
export class TicTacToeComponent {
  private snackBar = inject(MatSnackBar);  //уведомления
  protected service = inject(TicTacToeService);   //сервис
  protected fb = inject(FormBuilder);   //утилита для форм
  protected score$ = this.service.score$;    //observable из сервиса
   // Реактивные формы
  playerForm = this.fb.group({
    playerX: ['Игрок X', [Validators.required]],
    playerO: ['Игрок O', [Validators.required]]
  });

  constructor() {
    this.service.winner$.subscribe(winner => {
      if (winner === 'X') {
        this.snackBar.open(' Победил X!', 'OK', { duration: 3000 });
      } else if (winner === 'O') {
        this.snackBar.open( 'Победил O!', 'OK', { duration: 3000 });
      } else if (winner === 'draw') {
        this.snackBar.open(' Ничья!', 'OK', { duration: 3000 });
      }
    });
  }
   // Действия пользователя
  onCellClick(row: number, col: number): void {  //ход по клетке
    this.service.makeMove(row, col);
  }

  onReset(): void {  // новая игра
    this.service.resetGame();
  }

  onResetScore(): void {  //сброс счета
    this.service.resetScore();
  }

  getSymbol(cell: Cell): string {
    return cell === 'X' ? '×' : cell === 'O' ? '○' : '';
  }
}