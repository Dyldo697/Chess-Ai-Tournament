
import { Chess } from "https://esm.sh/chess.js@1.4.0";

// Create a new chess game.
export function createGame() {
  return new Chess();
}

// Get every legal move in the current position.
export function getLegalMoves(game) {
  return game.moves({ verbose: true });
}

// Apply a move using SAN notation, such as Nf3 or e4.
export function makeMove(game, move) {
  try {
    return game.move(move);
  } catch {
    return null;
  }
}

// Get the current board position.
export function getPosition(game) {
  return game.fen();
}

// Check whether the game has ended.
export function getGameStatus(game) {
  if (game.isCheckmate()) return "Checkmate";
  if (game.isStalemate()) return "Stalemate";
  if (game.isDraw()) return "Draw";
  if (game.isCheck()) return "Check";
  return "In progress";
}

// Export the game as PGN.
export function exportPGN(game) {
  return game.pgn();
}
