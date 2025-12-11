import { PlacedTile } from '../components/Board';
import { INITIAL_BOARD_LAYOUT, BonusType } from '../constants/Game';
import { TileBag } from './TileBag';

export const calculateScore = (newTiles: PlacedTile[], existingTiles: PlacedTile[]): number => {
  let wordScore = 0;
  let wordMultiplier = 1;

  newTiles.forEach(tile => {
    // If blank/joker -> 0 points, otherwise lookup
    let letterVal = tile.isBlank ? 0 : TileBag.getPoints(tile.letter);
    
    const bonus = INITIAL_BOARD_LAYOUT[tile.row][tile.col];
    
    // Letter multipliers (only count if not blank!)
    // Actually in Scrabble, a blank tile is 0, so 2x0 is still 0. Logic holds.
    if (bonus === BonusType.DL) letterVal *= 2;
    if (bonus === BonusType.TL) letterVal *= 3;
    
    // Word multipliers (ALWAYS count, even if tile is blank)
    if (bonus === BonusType.DW || bonus === BonusType.START) wordMultiplier *= 2;
    if (bonus === BonusType.TW) wordMultiplier *= 3;
    
    wordScore += letterVal;
  });
  
  return wordScore * wordMultiplier;
};
