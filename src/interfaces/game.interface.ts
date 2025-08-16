export type Value = 'X' | 'O' | null;

export interface IBoardCell {
    value: Value;
    lastModifiedTurn: number;
    index: number;
}


export interface IGameState {
    board: IBoardCell[][];
    currentTurnNumber: number;
    winner: Value;
}