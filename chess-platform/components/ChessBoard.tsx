'use client';

import { Chessboard } from 'react-chessboard';
import { useState } from 'react';

interface ChessBoardProps {
  position: string;
  onDrop: (sourceSquare: string, targetSquare: string) => boolean;
  boardOrientation?: 'white' | 'black';
  customSquareStyles?: Record<string, React.CSSProperties>;
}

export default function ChessBoard({
  position,
  onDrop,
  boardOrientation = 'white',
  customSquareStyles = {},
}: ChessBoardProps) {
  const [moveFrom, setMoveFrom] = useState<string>('');
  const [rightClickedSquares, setRightClickedSquares] = useState<Record<string, React.CSSProperties>>({});

  function onSquareClick(square: string) {
    if (!moveFrom) {
      setMoveFrom(square);
      return;
    }

    const result = onDrop(moveFrom, square);
    setMoveFrom('');
  }

  function onSquareRightClick(square: string) {
    const color = rightClickedSquares[square] ? undefined : 'rgba(255, 0, 0, 0.4)';
    setRightClickedSquares({
      ...rightClickedSquares,
      [square]: color ? { backgroundColor: color } : {},
    });
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Chessboard
        position={position}
        onPieceDrop={onDrop}
        onSquareClick={onSquareClick}
        onSquareRightClick={onSquareRightClick}
        boardOrientation={boardOrientation}
        customSquareStyles={{
          ...customSquareStyles,
          ...rightClickedSquares,
        }}
        customBoardStyle={{
          borderRadius: '8px',
          boxShadow: '0 10px 30px rgba(0, 0, 0, 0.5)',
        }}
      />
    </div>
  );
}
