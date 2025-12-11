import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView } from 'react-native';
import { GameScreen } from './src/screens/GameScreen';
import { WelcomeScreen } from './src/screens/WelcomeScreen';
import { useState } from 'react';

// Header component (alleen tonen tijdens spel)
const LogoHeader = () => (
  <View style={styles.logoContainer}>
    <Text style={styles.logoTextSerif}>Di</Text>
    <Text style={[styles.logoTextSerif, styles.logoX]}>X</Text>
    <Text style={styles.logoTextSerif}>ionary</Text>
  </View>
);

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'game'>('welcome');
  const [gameData, setGameData] = useState<{name: string, mode: string, id?: string} | null>(null);

  const handleStartGame = (name: string, mode: 'create' | 'join', id?: string) => {
    setGameData({ name, mode, id });
    setCurrentScreen('game');
  };

  return (
    <SafeAreaView style={styles.container}>
      {currentScreen === 'welcome' ? (
        <WelcomeScreen onStartGame={handleStartGame} />
      ) : (
        <>
          <View style={styles.header}>
            <LogoHeader />
          </View>
          {/* We geven de gameData mee aan GameScreen (straks gebruiken we die voor online) */}
          <GameScreen />
        </>
      )}
      <StatusBar style="light" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2C2C2C', 
  },
  header: {
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#4E342E',
    backgroundColor: '#3E2723',
    paddingTop: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.5,
    shadowRadius: 3,
    zIndex: 10,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'baseline', 
  },
  logoTextSerif: {
    fontFamily: 'serif', 
    fontSize: 28,
    color: '#E0C097', 
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  logoX: {
    fontSize: 36, 
    fontStyle: 'italic',
    color: '#F4D03F', 
    marginHorizontal: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 1,
  },
});
