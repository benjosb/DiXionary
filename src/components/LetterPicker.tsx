import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, ScrollView } from 'react-native';
import { CELL_SIZE } from '../constants/Game';

interface LetterPickerProps {
  visible: boolean;
  onSelect: (letter: string) => void;
  onCancel: () => void;
}

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

export const LetterPicker: React.FC<LetterPickerProps> = ({ visible, onSelect, onCancel }) => {
  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Kies een letter</Text>
          <Text style={styles.subtitle}>Voor je blanco steen</Text>
          
          <ScrollView contentContainerStyle={styles.grid}>
            {ALPHABET.map((char) => (
              <TouchableOpacity 
                key={char} 
                style={styles.letterBtn}
                onPress={() => onSelect(char)}
              >
                <Text style={styles.letterText}>{char}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
            <Text style={styles.cancelText}>Annuleren</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '90%',
    maxHeight: '80%',
    backgroundColor: '#333',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4D03F',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F4D03F',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
  },
  letterBtn: {
    width: 45,
    height: 45,
    backgroundColor: '#F4D03F',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
  },
  letterText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },
  cancelBtn: {
    marginTop: 20,
    padding: 10,
  },
  cancelText: {
    color: '#FF4D4D',
    fontSize: 16,
  }
});

