import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, Button, Alert, ScrollView } from 'react-native';
import { Board, PlacedTile } from '../components/Board';
import { Rack } from '../components/Rack';
import { LetterPicker } from '../components/LetterPicker'; 
import { ChallengeModal } from '../components/ChallengeModal';
import { validateMove, getMainWord } from '../utils/GameLogic';
import { TileBag } from '../utils/TileBag';
import { isValidWord, addToSessionDictionary } from '../utils/Dictionary';
import { calculateScore } from '../utils/ScoreCalculator';

// FIREBASE IMPORT
import { db } from '../config/firebase';
import { collection, addDoc } from 'firebase/firestore'; 

const gameBag = new TileBag();

export const GameScreen = () => {
  const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
  const [scores, setScores] = useState({ 1: 0, 2: 0 });
  
  const [racks, setRacks] = useState<{ 1: string[], 2: string[] }>({
    1: [],
    2: []
  });

  const [existingTiles, setExistingTiles] = useState<PlacedTile[]>([]);
  const [currentMoveTiles, setCurrentMoveTiles] = useState<PlacedTile[]>([]);
  const [selectedRackIdx, setSelectedRackIdx] = useState<number | null>(null);
  const [showJokerPicker, setShowJokerPicker] = useState(false);
  const [pendingJokerPos, setPendingJokerPos] = useState<{row: number, col: number} | null>(null);
  const [challengeInfo, setChallengeInfo] = useState<{visible: boolean, word: string} | null>(null);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    gameBag.reset();
    setRacks({
      1: gameBag.draw(7),
      2: gameBag.draw(7)
    });
    setScores({ 1: 0, 2: 0 });
    setExistingTiles([]);
    setCurrentMoveTiles([]);
    setCurrentPlayer(1);
  };

  const activeRack = racks[currentPlayer];
  const allDisplayTiles = [...existingTiles, ...currentMoveTiles];

  const handleRackSelect = (idx: number) => {
    if (selectedRackIdx === idx) {
      setSelectedRackIdx(null);
    } else {
      setSelectedRackIdx(idx);
    }
  };

  const handleBoardClick = (row: number, col: number) => {
    const clickedCurrentTileIndex = currentMoveTiles.findIndex(t => t.row === row && t.col === col);
    if (clickedCurrentTileIndex !== -1) {
        const tileToReturn = currentMoveTiles[clickedCurrentTileIndex];
        const newMoveTiles = [...currentMoveTiles];
        newMoveTiles.splice(clickedCurrentTileIndex, 1);
        setCurrentMoveTiles(newMoveTiles);
        const charToReturn = tileToReturn.isBlank ? '*' : tileToReturn.letter;
        setRacks(prev => ({...prev, [currentPlayer]: [...prev[currentPlayer], charToReturn]}));
        return;
    }
    const isOccupiedByExisting = existingTiles.some(t => t.row === row && t.col === col);
    if (isOccupiedByExisting) return;

    if (selectedRackIdx !== null) {
      const charToPlace = activeRack[selectedRackIdx];
      if (charToPlace === '*') {
        setPendingJokerPos({ row, col });
        setShowJokerPicker(true);
        return;
      }
      const newTile: PlacedTile = { row, col, letter: charToPlace, isBlank: false };
      setCurrentMoveTiles([...currentMoveTiles, newTile]);
      const newRack = [...activeRack];
      newRack.splice(selectedRackIdx, 1);
      setRacks(prev => ({ ...prev, [currentPlayer]: newRack }));
      setSelectedRackIdx(null);
    }
  };

  const handleJokerSelect = (letter: string) => {
    if (!pendingJokerPos || selectedRackIdx === null) return;
    const newTile: PlacedTile = { 
      row: pendingJokerPos.row, 
      col: pendingJokerPos.col, 
      letter: letter, 
      isBlank: true 
    };
    setCurrentMoveTiles([...currentMoveTiles, newTile]);
    const newRack = [...activeRack];
    newRack.splice(selectedRackIdx, 1);
    setRacks(prev => ({ ...prev, [currentPlayer]: newRack }));
    setSelectedRackIdx(null);
    setPendingJokerPos(null);
    setShowJokerPicker(false);
  };

  const finalizeTurn = (points: number) => {
    setExistingTiles([...existingTiles, ...currentMoveTiles]);
    setScores(prev => ({ ...prev, [currentPlayer]: prev[currentPlayer] + points }));
    const tilesNeeded = 7 - racks[currentPlayer].length;
    const newTiles = gameBag.draw(tilesNeeded);
    const fullRack = [...racks[currentPlayer], ...newTiles];
    setRacks(prev => ({ ...prev, [currentPlayer]: fullRack }));
    const nextPlayer = currentPlayer === 1 ? 2 : 1;
    setCurrentPlayer(nextPlayer);
    setCurrentMoveTiles([]);
    Alert.alert("Wissel Beurt", `Geef de telefoon aan Speler ${nextPlayer}`);
  };

  const handlePlay = () => {
    const validation = validateMove(currentMoveTiles, existingTiles);
    if (!validation.isValid) {
      Alert.alert("Ongeldige zet", validation.message);
      return;
    }
    const word = getMainWord(currentMoveTiles, existingTiles);
    const moveScore = calculateScore(currentMoveTiles, existingTiles);

    if (isValidWord(word)) {
      Alert.alert("Geldig Woord!", `"${word}" is goedgekeurd voor ${moveScore} punten.`, [{ text: "OK", onPress: () => finalizeTurn(moveScore) }]);
    } else {
      setChallengeInfo({ visible: true, word });
    }
  };

  const handleChallengeResponse = (approved: boolean) => {
    if (!challengeInfo) return;
    const word = challengeInfo.word;
    const moveScore = calculateScore(currentMoveTiles, existingTiles); 
    setChallengeInfo(null); 
    if (approved) {
      addToSessionDictionary(word);
      setTimeout(() => {
        Alert.alert("🌟 DIXIONARY!", `"${word}" is toegevoegd!\n(+${moveScore} punten)`, [{ text: "Doorgaan", onPress: () => finalizeTurn(moveScore) }]);
      }, 300);
    } else {
      setTimeout(() => {
        Alert.alert("Helaas...", "Het woord is afgekeurd. Probeer iets anders!");
        handleReset();
      }, 300);
    }
  };

  const handleReset = () => {
    const lettersToReturn = currentMoveTiles.map(t => t.isBlank ? '*' : t.letter);
    setRacks(prev => ({...prev, [currentPlayer]: [...prev[currentPlayer], ...lettersToReturn]}));
    setCurrentMoveTiles([]);
    setSelectedRackIdx(null);
  };

  // --- FIREBASE TEST FUNCTIE ---
  const createOnlineGame = async () => {
    try {
      const docRef = await addDoc(collection(db, "games"), {
        createdAt: new Date(),
        player1: "Jij",
        player2: "Tegenstander",
        status: "waiting",
        boardState: JSON.stringify(existingTiles), // Simpele opslag
        scores: scores
      });
      Alert.alert("Online!", `Spel aangemaakt met ID: ${docRef.id}`);
      console.log("Document written with ID: ", docRef.id);
    } catch (e) {
      console.error("Error adding document: ", e);
      Alert.alert("Fout", "Kon geen verbinding maken: " + e);
    }
  };

  return (
    <View style={styles.container}>
      <LetterPicker 
        visible={showJokerPicker} 
        onSelect={handleJokerSelect} 
        onCancel={() => { setShowJokerPicker(false); setPendingJokerPos(null); }}
      />

      <ChallengeModal 
        visible={!!challengeInfo}
        word={challengeInfo?.word || ""}
        player={currentPlayer}
        onApprove={() => handleChallengeResponse(true)}
        onReject={() => handleChallengeResponse(false)}
      />

      <View style={styles.headerInfo}>
         <View style={[styles.playerBox, currentPlayer === 1 && styles.activePlayer]}>
            <Text style={styles.playerLabel}>Speler 1</Text>
            <Text style={styles.scoreVal}>{scores[1]}</Text>
         </View>
         <View style={styles.bagInfo}>
            <Text style={{color: '#aaa'}}>Pot: {gameBag.remaining()}</Text>
         </View>
         <View style={[styles.playerBox, currentPlayer === 2 && styles.activePlayer]}>
            <Text style={styles.playerLabel}>Speler 2</Text>
            <Text style={styles.scoreVal}>{scores[2]}</Text>
         </View>
      </View>

      <View style={styles.boardArea}>
        <Board placedTiles={allDisplayTiles} onCellPress={handleBoardClick} />
      </View>
      
      <View style={styles.controlsArea}>
         <View style={styles.actionRow}>
            <Button title="Terugleggen" onPress={handleReset} color="#FF4D4D" />
            <Button title="SPEEL" onPress={handlePlay} color="#4CAF50" />
         </View>
         <Rack 
            letters={activeRack} 
            selectedIdx={selectedRackIdx} 
            onSelect={handleRackSelect} 
         />
         {/* TIJDELIJKE TEST KNOP */}
         <Button title="Test Online Verbinding" onPress={createOnlineGame} color="#2196F3" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  headerInfo: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
    height: 60,
  },
  playerBox: {
    alignItems: 'center',
    padding: 5,
    borderRadius: 5,
    minWidth: 70,
  },
  activePlayer: {
    backgroundColor: '#333',
    borderWidth: 1,
    borderColor: '#F4D03F',
  },
  playerLabel: {
    color: '#ccc',
    fontSize: 12,
  },
  scoreVal: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  bagInfo: {
    alignItems: 'center',
  },
  boardArea: {
    flex: 0.65, 
    justifyContent: 'center',
  },
  controlsArea: {
    flex: 0.25,
    width: '100%',
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    marginBottom: 10,
  },
});
