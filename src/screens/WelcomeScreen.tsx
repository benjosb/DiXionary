import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';

interface WelcomeScreenProps {
  onStartGame: (playerName: string, mode: 'create' | 'join', gameId?: string) => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartGame }) => {
  const [playerName, setPlayerName] = useState('');
  const [joinCode, setJoinCode] = useState('');
  const [mode, setMode] = useState<'menu' | 'join'>('menu');

  const handleCreate = () => {
    if (!playerName.trim()) {
      Alert.alert("Naam nodig", "Vul eerst je naam in!");
      return;
    }
    onStartGame(playerName, 'create');
  };

  const handleJoin = () => {
    if (!playerName.trim()) {
      Alert.alert("Naam nodig", "Vul eerst je naam in!");
      return;
    }
    if (!joinCode.trim()) {
      Alert.alert("Code nodig", "Vul de spelcode van je vriend in!");
      return;
    }
    onStartGame(playerName, 'join', joinCode);
  };

  return (
    <View style={styles.container}>
      
      <View style={styles.logoSection}>
        <View style={styles.logoRow}>
          <Text style={styles.logoSerif}>Di</Text>
          <Text style={[styles.logoSerif, styles.logoX]}>X</Text>
          <Text style={styles.logoSerif}>ionary</Text>
        </View>
        <Text style={styles.slogan}>more (than) words</Text>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.label}>Jouw Naam:</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Bijv. DiX" 
          placeholderTextColor="#666"
          value={playerName}
          onChangeText={setPlayerName}
        />

        {mode === 'menu' ? (
          <View style={styles.buttonGroup}>
            <TouchableOpacity style={styles.mainBtn} onPress={handleCreate}>
              <Text style={styles.btnText}>NIEUW SPEL</Text>
              <Text style={styles.subText}>Start een nieuw potje</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.secondaryBtn} onPress={() => setMode('join')}>
              <Text style={styles.secBtnText}>Mee doen met code</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.joinGroup}>
             <Text style={styles.label}>Spel Code:</Text>
             <TextInput 
                style={[styles.input, styles.codeInput]} 
                placeholder="XYZ123" 
                placeholderTextColor="#666"
                value={joinCode}
                onChangeText={text => setJoinCode(text.toUpperCase())}
                autoCapitalize="characters"
             />
             <TouchableOpacity style={styles.mainBtn} onPress={handleJoin}>
                <Text style={styles.btnText}>GAAN!</Text>
             </TouchableOpacity>
             <TouchableOpacity onPress={() => setMode('menu')}>
                <Text style={styles.backLink}>Terug</Text>
             </TouchableOpacity>
          </View>
        )}
      </View>
      
      <Text style={styles.footer}>v0.2 - Alpha</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C2C',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 50,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  logoSerif: {
    fontFamily: 'serif',
    fontSize: 40,
    color: '#E0C097',
    fontWeight: 'bold',
  },
  logoX: {
    fontSize: 55,
    fontStyle: 'italic',
    color: '#F4D03F',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
  },
  slogan: {
    color: '#AAA',
    fontSize: 18,
    fontStyle: 'italic',
    marginTop: 5,
    fontFamily: 'serif',
    letterSpacing: 1,
  },
  formSection: {
    width: '100%',
    maxWidth: 300,
  },
  label: {
    color: '#E0C097',
    marginBottom: 5,
    fontWeight: 'bold',
  },
  input: {
    backgroundColor: '#3E2723',
    color: '#FFF',
    padding: 15,
    borderRadius: 8,
    fontSize: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#5D4037',
  },
  codeInput: {
    textAlign: 'center',
    letterSpacing: 5,
    fontWeight: 'bold',
  },
  buttonGroup: {
    gap: 15,
  },
  joinGroup: {
    gap: 10,
  },
  mainBtn: {
    backgroundColor: '#F4D03F',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    elevation: 3,
  },
  secondaryBtn: {
    backgroundColor: 'transparent',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F4D03F',
  },
  btnText: {
    color: '#3E2723',
    fontWeight: 'bold',
    fontSize: 18,
  },
  secBtnText: {
    color: '#F4D03F',
    fontWeight: 'bold',
    fontSize: 16,
  },
  subText: {
    color: '#5D4037',
    fontSize: 12,
  },
  backLink: {
    color: '#AAA',
    textAlign: 'center',
    marginTop: 10,
    textDecorationLine: 'underline',
  },
  footer: {
    position: 'absolute',
    bottom: 20,
    color: '#444',
    fontSize: 12,
  }
});

