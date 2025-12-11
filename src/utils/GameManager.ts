import { 
    collection, 
    addDoc, 
    doc, 
    onSnapshot, 
    updateDoc, 
    getDoc,
    setDoc
  } from 'firebase/firestore';
  import { db } from '../config/firebase';
  import { PlacedTile } from '../components/Board';
  
  // Interface voor wat we in Firebase opslaan
  export interface GameState {
    id?: string;
    status: 'waiting' | 'playing' | 'finished';
    player1: { name: string, score: number, rack: string[] };
    player2: { name: string, score: number, rack: string[] } | null;
    currentPlayer: 1 | 2;
    boardState: string; // JSON string van PlacedTile[]
    lastMoveWord?: string; // Voor notificaties
    dixionaryWords: string[]; // Woorden die goedgekeurd zijn in deze sessie
    bagRemaining: number; // Aantal letters in pot
    createdAt: any;
  }
  
  export const createGame = async (playerName: string, initialRack: string[]): Promise<string> => {
    try {
      const gameRef = await addDoc(collection(db, "games"), {
        status: 'waiting',
        player1: { 
            name: playerName, 
            score: 0, 
            rack: initialRack 
        },
        player2: null,
        currentPlayer: 1,
        boardState: JSON.stringify([]), // Leeg bord
        dixionaryWords: [],
        bagRemaining: 86, // (Totaal - 14 voor racks)
        createdAt: new Date()
      });
      return gameRef.id;
    } catch (e) {
      console.error("Error creating game:", e);
      throw e;
    }
  };
  
  export const joinGame = async (gameId: string, playerName: string, initialRack: string[]): Promise<boolean> => {
    try {
      const gameRef = doc(db, "games", gameId);
      const gameSnap = await getDoc(gameRef);
  
      if (!gameSnap.exists()) {
        throw new Error("Spelcode bestaat niet!");
      }
  
      const data = gameSnap.data();
      if (data.status !== 'waiting' && data.player2?.name !== playerName) {
         throw new Error("Spel is al vol of bezig!");
      }

      // Alleen joinen als P2 nog leeg is
      if (!data.player2) {
          await updateDoc(gameRef, {
            player2: { 
                name: playerName, 
                score: 0, 
                rack: initialRack 
            },
            status: 'playing' // Start het spel!
          });
      }
      return true;
    } catch (e) {
      console.error("Error joining game:", e);
      throw e;
    }
  };
  
  // Luister naar veranderingen (Realtime!)
  export const subscribeToGame = (gameId: string, onUpdate: (game: GameState) => void) => {
    return onSnapshot(doc(db, "games", gameId), (doc) => {
      if (doc.exists()) {
        onUpdate({ id: doc.id, ...doc.data() } as GameState);
      }
    });
  };
  
  // Doe een zet
  export const updateGameMove = async (
    gameId: string, 
    newBoardState: PlacedTile[], 
    newPlayer1Data: any, 
    newPlayer2Data: any,
    nextPlayer: 1 | 2,
    wordPlayed: string
  ) => {
     const gameRef = doc(db, "games", gameId);
     await updateDoc(gameRef, {
        boardState: JSON.stringify(newBoardState),
        player1: newPlayer1Data,
        player2: newPlayer2Data,
        currentPlayer: nextPlayer,
        lastMoveWord: wordPlayed
     });
  };
  
  // Update alleen de 'Dixionary' (woord goedkeuren)
  export const addWordToOnlineDixionary = async (gameId: string, word: string, currentList: string[]) => {
    const gameRef = doc(db, "games", gameId);
    await updateDoc(gameRef, {
        dixionaryWords: [...currentList, word]
    });
  };

