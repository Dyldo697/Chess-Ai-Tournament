
const VALID_RESULTS = ["1-0", "0-1", "1/2-1/2"];

export function recordResult(fixtures, gameId, result, pgn = "") {
  if (!VALID_RESULTS.includes(result)) {
    throw new Error("Invalid chess result.");
  }

  const gameIndex = fixtures.findIndex(game => game.id === gameId);

  if (gameIndex === -1) {
    throw new Error("Game not found.");
  }

  const updatedFixtures = fixtures.map(game =>
    game.id === gameId
      ? {
          ...game,
          result,
          pgn,
          completedAt: new Date().toISOString()
        }
      : game
  );

  return updatedFixtures;
}

export function getGame(fixtures, gameId) {
  return fixtures.find(game => game.id === gameId) ?? null;
}

export function getProgress(fixtures) {
  const completed = fixtures.filter(game =>
    VALID_RESULTS.includes(game.result)
  ).length;

  return {
    completed,
    total: fixtures.length,
    remaining: fixtures.length - completed,
    percentage: fixtures.length === 0
      ? 0
      : Math.round((completed / fixtures.length) * 100)
  };
}
