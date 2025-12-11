export const BOARD_SIZE = 15;
export const CELL_SIZE = 25; 

export enum BonusType {
  NONE = 'NONE',
  DL = 'DL', // Double Letter (Lichtblauw)
  TL = 'TL', // Triple Letter (Blauw)
  DW = 'DW', // Double Word (Roze)
  TW = 'TW', // Triple Word (Rood)
  START = 'START', // (Ster/Roze)
}

// Helper to create the symmetrical board
const _layout = Array(15).fill(null).map(() => Array(15).fill(BonusType.NONE));

const setSymmetrical = (r: number, c: number, type: BonusType) => {
  _layout[r][c] = type;
  _layout[r][14 - c] = type;
  _layout[14 - r][c] = type;
  _layout[14 - r][14 - c] = type;
};

// Triple Word (TW) - Corners and centers of edges
setSymmetrical(0, 0, BonusType.TW);
setSymmetrical(0, 7, BonusType.TW);
setSymmetrical(7, 0, BonusType.TW);

// Double Word (DW) - Diagonals
setSymmetrical(1, 1, BonusType.DW);
setSymmetrical(2, 2, BonusType.DW);
setSymmetrical(3, 3, BonusType.DW);
setSymmetrical(4, 4, BonusType.DW);
setSymmetrical(7, 7, BonusType.START); // Center is technically a DW usually

// Triple Letter (TL)
setSymmetrical(1, 5, BonusType.TL);
setSymmetrical(5, 1, BonusType.TL);
setSymmetrical(5, 5, BonusType.TL);
setSymmetrical(5, 9, BonusType.TL);
setSymmetrical(9, 5, BonusType.TL);

// Double Letter (DL)
setSymmetrical(0, 3, BonusType.DL);
setSymmetrical(3, 0, BonusType.DL);
setSymmetrical(2, 6, BonusType.DL);
setSymmetrical(6, 2, BonusType.DL);
setSymmetrical(6, 6, BonusType.DL);
setSymmetrical(6, 8, BonusType.DL);
setSymmetrical(8, 6, BonusType.DL);
setSymmetrical(7, 3, BonusType.DL);
setSymmetrical(3, 7, BonusType.DL);

export const INITIAL_BOARD_LAYOUT = _layout;
