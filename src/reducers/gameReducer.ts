import type { IBoardCell, IGameState, Value } from "../interfaces/game.interface";
import { createInitBoard } from "../utils/create-init-board";

const GameActionKind = {
    RESTERT: 'RESTERT',
    TURN: 'TURN',
    SET_WINNER: 'SET_WINNER',
}

// An interface for our actions
type CountAction = {
    type: 'RESTERT';
} | {
    type: 'TURN';
    board: IBoardCell[][];
} | {
    type: 'SET_WINNER';
    winner: Value;
};


// Our reducer function that uses a switch statement to handle our actions
function gameReducer(state: IGameState, action: CountAction) {
    
    const { type } = action;
    
    switch (type) {
        case 'RESTERT':
            return {
                ...state,
                board: createInitBoard(),
                currentTurnNumber: 0,
                winner: null,
            };
        case 'TURN':
            return {
                ...state,
                currentTurnNumber: state.currentTurnNumber + 1,
                board: action.board,
            };
        case 'SET_WINNER':
            return {
                ...state,
                winner: action.winner,
            };
        default:
            return state;
    }
}

export { gameReducer, GameActionKind };