import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Animated } from 'react-native';
import { CELL_SIZE } from '../constants/Game';

interface ChallengeModalProps {
  visible: boolean;
  word: string;
  player: number; // Wie heeft het gelegd?
  onApprove: () => void;
  onReject: () => void;
}

export const ChallengeModal: React.FC<ChallengeModalProps> = ({ visible, word, player, onApprove, onReject }) => {
  const opponent = player === 1 ? 2 : 1;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          
          <View style={styles.headerStrip}>
            <Text style={styles.headerText}>DIXIONARY ALERT 🚨</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.introText}>
              Speler {player} legt:
            </Text>
            
            <View style={styles.wordBox}>
              <Text style={styles.wordText}>{word}</Text>
            </View>

            <Text style={styles.problemText}>
              Dit woord staat niet in het woordenboek!
            </Text>

            <Text style={styles.powerText}>
              Speler {opponent}, wat vind jij?
            </Text>
          </View>

          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.rejectBtn} onPress={onReject}>
              <Text style={styles.btnText}>👎 WEG ERMEE</Text>
              <Text style={styles.subBtnText}>(Afkeuren)</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.approveBtn} onPress={onApprove}>
              <Text style={styles.btnText}>🌟 DIXIONARY!</Text>
              <Text style={styles.subBtnText}>(Goedkeuren)</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)', // Donkerder voor drama
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '85%',
    backgroundColor: '#FFF',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  headerStrip: {
    backgroundColor: '#333',
    padding: 15,
    alignItems: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#F4D03F',
  },
  headerText: {
    color: '#F4D03F',
    fontSize: 20,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  content: {
    padding: 25,
    alignItems: 'center',
  },
  introText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  wordBox: {
    backgroundColor: '#F4D03F',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginBottom: 20,
    transform: [{ rotate: '-2deg' }], // Speels effect
    borderWidth: 2,
    borderColor: '#333',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
  },
  wordText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 2,
  },
  problemText: {
    fontSize: 14,
    color: '#FF4D4D', // Rood
    fontWeight: 'bold',
    marginBottom: 5,
    textAlign: 'center',
  },
  powerText: {
    fontSize: 18,
    color: '#333',
    fontWeight: 'bold',
    marginTop: 10,
    textAlign: 'center',
  },
  buttonRow: {
    flexDirection: 'row',
    height: 90,
  },
  rejectBtn: {
    flex: 1,
    backgroundColor: '#E0E0E0',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#CCC',
  },
  approveBtn: {
    flex: 1,
    backgroundColor: '#4CAF50', // Dixionary Groen
    justifyContent: 'center',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#388E3C',
  },
  btnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  subBtnText: {
    fontSize: 10,
    color: '#555',
  }
});

