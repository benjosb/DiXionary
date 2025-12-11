import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Cell } from './Cell';
import { BOARD_SIZE, BonusType, INITIAL_BOARD_LAYOUT } from '../constants/Game';

export interface PlacedTile {
  row: number;
  col: number;
  letter: string;
  isBlank?: boolean; // New property to track jokers
}

interface BoardProps {
  placedTiles: PlacedTile[];
  onCellPress: (row: number, col: number) => void;
}

export const Board: React.FC<BoardProps> = ({ placedTiles, onCellPress }) => {
  
  const getTileAt = (row: number, col: number) => {
    return placedTiles.find(t => t.row === row && t.col === col);
  };

  const renderRow = (rowIdx: number) => {
    const cells = [];
    for (let colIdx = 0; colIdx < BOARD_SIZE; colIdx++) {
      const bonus = INITIAL_BOARD_LAYOUT[rowIdx][colIdx];
      const tile = getTileAt(rowIdx, colIdx);

      cells.push(
        <Cell 
          key={`${rowIdx}-${colIdx}`} 
          row={rowIdx} 
          col={colIdx} 
          bonus={bonus}
          letter={tile?.letter}
          isBlank={tile?.isBlank} // Pass the joker status
          onPress={onCellPress}
        />
      );
    }
    return (
      <View key={rowIdx} style={styles.row}>
        {cells}
      </View>
    );
  };

  const rows = [];
  for (let i = 0; i < BOARD_SIZE; i++) {
    rows.push(renderRow(i));
  }

  return (
    <View style={styles.boardContainer}>
      <View style={styles.grid}>
        {rows}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boardContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
    backgroundColor: '#333',
    borderRadius: 8,
  },
  grid: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#000',
  },
  row: {
    flexDirection: 'row',
  },
});
