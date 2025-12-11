import React from 'react';
import { View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { CELL_SIZE } from '../constants/Game';
import { TileBag } from '../utils/TileBag';

interface RackProps {
  letters: string[];
  selectedIdx: number | null;
  onSelect: (idx: number) => void;
}

export const Rack: React.FC<RackProps> = ({ letters, selectedIdx, onSelect }) => {
  // We willen altijd 7 slots tonen, ook als er minder letters zijn
  // We vullen de letters array aan met null/undefined tot 7 items
  const slots = Array(7).fill(null).map((_, i) => letters[i] || null);

  return (
    <View style={styles.container}>
      <View style={styles.rackBase}>
        {slots.map((letter, idx) => {
          if (!letter) {
             // Leeg slot (hout textuur placeholder)
             return (
               <View key={`empty-${idx}`} style={styles.emptySlot} />
             );
          }

          return (
            <TouchableOpacity
              key={`rack-${idx}`}
              style={[
                styles.tile, 
                selectedIdx === idx && styles.selectedTile
              ]}
              onPress={() => onSelect(idx)}
            >
              <Text style={styles.letter}>{letter}</Text>
              <Text style={styles.points}>{TileBag.getPoints(letter)}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    alignItems: 'center',
  },
  rackBase: {
    flexDirection: 'row',
    backgroundColor: '#5D4037', // Donkerder hout voor de basis
    padding: 10,
    borderRadius: 8,
    gap: 6,
    borderBottomWidth: 4,
    borderBottomColor: '#3E2723', // Schaduw randje voor 3D effect
  },
  emptySlot: {
    width: CELL_SIZE * 1.5,
    height: CELL_SIZE * 1.5,
    backgroundColor: '#4E342E', // Nog donkerder, "in" het plankje
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#3E2723',
    opacity: 0.5,
  },
  tile: {
    width: CELL_SIZE * 1.5,
    height: CELL_SIZE * 1.5,
    backgroundColor: '#F4D03F',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#d4b01f',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    position: 'relative',
  },
  selectedTile: {
    borderColor: '#FFF',
    borderWidth: 2,
    transform: [{ translateY: -8 }], // Komt echt "los" van het plankje
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
  },
  letter: {
    fontSize: CELL_SIZE * 0.9,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  points: {
    position: 'absolute',
    bottom: 2,
    right: 4,
    fontSize: CELL_SIZE * 0.4,
    fontWeight: 'bold',
    color: '#444',
  },
});
