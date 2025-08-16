import React, { type FC } from 'react'
import { createPortal } from 'react-dom';
import type { Value } from '../../interfaces/game.interface';
import ModalContent from './ModalContent';


type WinnerModalProps = {
    showModal: boolean;
    onClosing: () => void;
    winner: Value;
}

const WinnerModal: FC<WinnerModalProps> = ({showModal, onClosing, winner}) => {

      return (
    <>
      {showModal && createPortal(
        <ModalContent onClose={onClosing} winner={winner} />,
        document.body
      )}
    </>
  );
}

export default WinnerModal;