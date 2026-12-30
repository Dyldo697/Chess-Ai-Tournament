
import { players } from "./playerProfiles.js";

// Reproducible random number generator
function seededRandom(seed) {
  let value = seed >>> 0;

  return function () {
    value += 0x6D2B79F5;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Shuffle players using a saved seed
function shuffle(array, seed) {
  const random = seededRandom(seed);
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

// Create eight groups of four
export function createGroups(seed = 20261229) {
  if (players.length !== 32) {
    throw new Error("Tournament requires exactly 32 players.");
  }

  const shuffled = shuffle(players, seed);

  return Array.from({ length: 8 }, (_, index) => ({
    name: `Group ${String.fromCharCode(65 + index)}`,
    players: shuffled.slice(index * 4, index * 4 + 4)
  }));
}

// Create both-color fixtures for a double round-robin
export function createFixtures(groups) {
  const fixtures = [];

  for (const group of groups) {
    for (let i = 0; i < group.players.length; i++) {
      for (let j = i + 1; j < group.players.length; j++) {
        const a = group.players[i];
        const b = group.players[j];

        fixtures.push({
          id: `${group.name}-${a.id}-${b.id}-1`,
          group: group.name,
          white: a.id,
          black: b.id,
          result: null
        });

        fixtures.push({
          id: `${group.name}-${b.id}-${a.id}-2`,
          group: group.name,
          white: b.id,
          black: a.id,
          result: null
        });
      }
    }
  }

  return fixtures;
}
