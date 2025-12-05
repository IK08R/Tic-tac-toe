
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Player = 'X' | 'O';
export type Cell = Player | null;
export type Board = Cell[][];

@Injectable({
  providedIn: 'root'
})
export class TicTacToeService {
  private boardSize = 3;
  private board: Board = this.createEmptyBoard();
  private currentPlayerSubject = new BehaviorSubject<Player>('X');
  private winnerSubject = new BehaviorSubject<Player | 'draw' | null>(null);
  private gameOverSubject = new BehaviorSubject<boolean>(false);
  private scoreSubject = new BehaviorSubject<{ X: number; O: number }>({ X: 0, O: 0 });
   
  // Публичные observable
  readonly currentPlayer$ = this.currentPlayerSubject.asObservable();
  readonly winner$ = this.winnerSubject.asObservable();
  readonly gameOver$ = this.gameOverSubject.asObservable();
  readonly score$ = this.scoreSubject.asObservable();

  //Инициализация доски 
  private createEmptyBoard(): Board {
    return Array(this.boardSize).fill(null).map(() => Array(this.boardSize).fill(null));
  }

  getBoard(): Board {
    return this.board;
  }
  //Логика игры
  makeMove(row: number, col: number): void {
    if (this.board[row][col] || this.gameOverSubject.value) return;

    //делаем ход
    const player = this.currentPlayerSubject.value;
    this.board[row][col] = player;

    //проверка хода
    if (this.checkWinner(row, col, player)) {  //Победа
      this.winnerSubject.next(player);
      this.gameOverSubject.next(true);
      this.onGameEnd(player);
    } else if (this.isBoardFull()) { //Ничья
      this.winnerSubject.next('draw');
      this.gameOverSubject.next(true);
    } else {    //Ход переходит другому игроку
      this.currentPlayerSubject.next(player === 'X' ? 'O' : 'X');
    }
  }
  //Проверка на красавчика
  private checkWinner(row: number, col: number, player: Player): boolean {
    const board = this.board;
    //победа по строке
    if (board[row].every(cell => cell === player)) return true;
    //победа по столбцу
    if (board.every(r => r[col] === player)) return true;
    //диагональ убывающая
    if (row === col && board.every((r, i) => r[i] === player)) return true;
    //диагональ возрастающая
    if (row + col === this.boardSize - 1 && board.every((r, i) => r[this.boardSize - 1 - i] === player)) return true;
    return false;
  }
  //заполнена ли доска
  private isBoardFull(): boolean {
    return this.board.flat().every(cell => cell !== null);
  }
  //Обновление  счета
  private onGameEnd(winner: Player): void {
    const score = this.scoreSubject.value;
    if (winner === 'X') {
      this.scoreSubject.next({ ...score, X: score.X + 1 });
    } else if (winner === 'O') {
      this.scoreSubject.next({ ...score, O: score.O + 1 });
    }
  }
  //сброс игры
  resetGame(): void {
    this.board = this.createEmptyBoard();
    this.currentPlayerSubject.next('X');
    this.winnerSubject.next(null);
    this.gameOverSubject.next(false);
  }
  //счета
  resetScore(): void {
    this.scoreSubject.next({ X: 0, O: 0 });
  }
}