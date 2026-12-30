
export function calculateStandings(group, fixtures) {
  const standings = group.players.map(player => ({
    id: player.id,
    name: player.name,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    points: 0
  }));

  const table = Object.fromEntries(
    standings.map(player => [player.id, player])
  );

  for (const game of fixtures) {
    if (game.group !== group.name || game.result === null) {
      continue;
    }

    const white = table[game.white];
    const black = table[game.black];

    if (!white || !black) {
      continue;
    }

    white.played++;
    black.played++;

    if (game.result === "1-0") {
      white.wins++;
      white.points += 1;
      black.losses++;
    } else if (game.result === "0-1") {
      black.wins++;
      black.points += 1;
      white.losses++;
    } else if (game.result === "1/2-1/2") {
      white.draws++;
      black.draws++;
      white.points += 0.5;
      black.points += 0.5;
    } else {
      throw new Error(`Invalid result: ${game.result}`);
    }
  }

  return standings.sort((a, b) =>
    b.points - a.points ||
    b.wins - a.wins ||
    a.name.localeCompare(b.name)
  );
}

// The top two qualify for the knockout.
export function getQualifiers(groups, fixtures) {
  return groups.flatMap(group =>
    calculateStandings(group, fixtures).slice(0, 2)
  );
}
