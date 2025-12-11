import { PlacedTile } from '../components/Board';

// Hulpfunctie om te sorteren
const sortTiles = (tiles: PlacedTile[], isHorizontal: boolean) => {
  return [...tiles].sort((a, b) => isHorizontal ? a.col - b.col : a.row - b.row);
};

// Hulpfunctie om een tegel op een specifieke plek te vinden
const getTileAt = (row: number, col: number, allTiles: PlacedTile[]) => {
  return allTiles.find(t => t.row === row && t.col === col);
};

export const validateMove = (newTiles: PlacedTile[], existingTiles: PlacedTile[]): { isValid: boolean; message?: string } => {
  if (newTiles.length === 0) {
    return { isValid: false, message: 'Je hebt geen letters gelegd.' };
  }

  const isFirstTurn = existingTiles.length === 0;
  if (isFirstTurn) {
    const hitsCenter = newTiles.some(tile => tile.row === 7 && tile.col === 7);
    if (!hitsCenter) {
      return { isValid: false, message: 'De eerste zet moet over het midden (de ster) gaan.' };
    }
  }

  const firstRow = newTiles[0].row;
  const firstCol = newTiles[0].col;

  const isHorizontal = newTiles.length > 1 ? newTiles.every(tile => tile.row === firstRow) : true;
  const isVertical = newTiles.length > 1 ? newTiles.every(tile => tile.col === firstCol) : true;

  if (!isHorizontal && !isVertical) {
    return { isValid: false, message: 'Letters moeten in één rechte lijn geplaatst worden.' };
  }
  
  return { isValid: true };
};

export const getMainWord = (newTiles: PlacedTile[], existingTiles: PlacedTile[]): string => {
  if (newTiles.length === 0) return "";

  const allTiles = [...existingTiles, ...newTiles];
  
  let isHorizontal = true;
  
  if (newTiles.length > 1) {
    isHorizontal = newTiles[0].row === newTiles[1].row;
  } else {
    const t = newTiles[0];
    const hasHorizontalNeighbors = getTileAt(t.row, t.col - 1, existingTiles) || getTileAt(t.row, t.col + 1, existingTiles);
    isHorizontal = !!hasHorizontalNeighbors;
  }

  const sortedNew = sortTiles(newTiles, isHorizontal);
  const firstNew = sortedNew[0];
  const lastNew = sortedNew[sortedNew.length - 1];

  let startRow = firstNew.row;
  let startCol = firstNew.col;
  let endRow = lastNew.row;
  let endCol = lastNew.col;

  if (isHorizontal) {
    while (getTileAt(startRow, startCol - 1, allTiles)) {
      startCol--;
    }
    while (getTileAt(startRow, endCol + 1, allTiles)) {
      endCol++;
    }
  } else {
    while (getTileAt(startRow - 1, startCol, allTiles)) {
      startRow--;
    }
    while (getTileAt(endRow + 1, startCol, allTiles)) {
      endRow++;
    }
  }

  let word = "";
  if (isHorizontal) {
    for (let c = startCol; c <= endCol; c++) {
      const t = getTileAt(startRow, c, allTiles);
      word += t ? t.letter : "_";
    }
  } else {
    for (let r = startRow; r <= endRow; r++) {
      const t = getTileAt(r, startCol, allTiles);
      word += t ? t.letter : "_";
    }
  }

  return word;
};


