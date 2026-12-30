
import { createFixtures } from "./tournament.js";

// Generate a round-robin schedule for one group.
// Each round has two games, with no player playing twice.
export function createGroupSchedule(group) {
  const players = [...group.players];

  if (players.length !== 4) {
    throw new Error("Each group must have exactly four players.");
  }

  // Circle method: add a placeholder if player count is odd.
  const rotation = [...players];
  const rounds = [];

  for (let round = 0; round < rotation.length - 1; round++) {
    const games = [];

    for (let i = 0; i < rotation.length / 2; i++) {
      const a = rotation[i];
      const b = rotation[rotation.length - 1 - i];

      if (a && b) {
        games.push({
          round: round + 1,
          white: a.id,
          black: b.id
        });
      }
    }

    rounds.push(games);

    // Rotate everyone except the first player.
    rotation.splice(1, 0, rotation.pop());
  }

  // Repeat with colors reversed for the second half.
  const reverseRounds = rounds.map((games, index) =>
    games.map(game => ({
      round: index + rounds.length + 1,
      white: game.black,
      black: game.white
    }))
  );

  return [...rounds, ...reverseRounds];
}

// Generate the full tournament schedule.
export function createFullSchedule(groups) {
  return groups.map(group => ({
    group: group.name,
    rounds: createGroupSchedule(group)
  }));
}
