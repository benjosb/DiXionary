import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { BonusType, CELL_SIZE } from '../constants/Game';
import { TileBag } from '../utils/TileBag';

interface CellProps {
  row: number;
  col: number;
  bonus?: BonusType;
  letter?: string;
  isBlank?: boolean;
  onPress?: (row: number, col: number) => void;
}

const getBonusColor = (bonus?: BonusType) => {
  switch (bonus) {
    case BonusType.TW: return '#FF4D4D'; // Red
    case BonusType.DW: return '#FF99CC'; // Pink
    case BonusType.TL: return '#3399FF'; // Blue
    case BonusType.DL: return '#99CCFF'; // Light Blue
    case BonusType.START: return '#FF99CC'; // Pink (Star)
    default: return '#E0E0E0'; // Grey default
  }
};

const getBonusText = (bonus?: BonusType) => {
    switch (bonus) {
      case BonusType.TW: return '3W';
      case BonusType.DW: return '2W';
      case BonusType.TL: return '3L';
      case BonusType.DL: return '2L';
      case BonusType.START: return '★';
      default: return '';
    }
  };

export const Cell: React.FC<CellProps> = ({ row, col, bonus, letter, isBlank, onPress }) => {
  // If blank (joker), points are 0. Otherwise look up in bag.
  const points = letter ? (isBlank ? 0 : TileBag.getPoints(letter)) : 0;

  return (
    <TouchableOpacity 
      style={[styles.cell, { backgroundColor: getBonusColor(bonus) }]} 
      onPress={() => onPress && onPress(row, col)}
    >
      {letter ? (
        <View style={styles.tile}>
          <Text style={styles.letter}>{letter}</Text>
          <Text style={styles.points}>{points}</Text>
        </View>
      ) : (
        <Text style={styles.bonusText}>{getBonusText(bonus)}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  cell: {
    width: CELL_SIZE,
    height: CELL_SIZE,
    borderWidth: 0.5,
    borderColor: '#999',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tile: {
    width: '90%',
    height: '90%',
    backgroundColor: '#F4D03F', // Tile color
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 1, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 1,
    position: 'relative', 
  },
  letter: {
    fontSize: CELL_SIZE * 0.6,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 2,
  },
  points: {
    position: 'absolute',
    bottom: 1,
    right: 2,
    fontSize: CELL_SIZE * 0.3,
    fontWeight: 'bold',
    color: '#444',
  },
  bonusText: {
    fontSize: CELL_SIZE * 0.35,
    color: '#555',
    fontWeight: '600',
  }
});
