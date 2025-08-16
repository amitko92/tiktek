import React from 'react';
import Header from './hadear/Header';
import BoardGame from './board-game/BoardGame';
import { useGame } from '../hooks/useGame';
import WinnerModal from './winner-modal/WinnerModal';

const Game = () => {

    const { restartGame, handleCellClick, gameState,
        isModalOpen
    } = useGame();

    
    return (
        <div className='h-screen w-full p-4 bg-slate-50'>
            <WinnerModal onClosing={restartGame} showModal={isModalOpen} winner={gameState.winner} />
            <Header restartGame={restartGame} />
            <BoardGame handleCellClick={handleCellClick} board={gameState.board} />
        </div>
    );
}

export default Game;