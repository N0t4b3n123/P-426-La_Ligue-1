/**
 * Player statistics derived from validated team registrations and finished bracket matches.
 * A team result is attributed to each player listed in that team's registration.
 */
const normalize = (value) =>
  (value ?? "").trim().replace(/\s+/g, " ").toLocaleLowerCase();

export function listPlayers(registrations) {
  const players = new Map();
  for (const registration of registrations) {
    if (registration.status !== "accepted") continue;
    for (const rawName of registration.players ?? []) {
      const name = (rawName ?? "").trim().replace(/\s+/g, " ");
      if (name && !players.has(normalize(name)))
        players.set(normalize(name), name);
    }
  }
  return [...players.values()].sort((a, b) => a.localeCompare(b));
}

export function getPlayerStats(playerName, registrations, tournaments) {
  const key = normalize(playerName);
  const teams = new Map();
  for (const registration of registrations) {
    if (registration.status !== "accepted") continue;
    if ((registration.players ?? []).some((name) => normalize(name) === key)) {
      teams.set(registration.id, registration);
    }
  }

  const stats = {
    player: playerName,
    matchesPlayed: 0,
    wins: 0,
    losses: 0,
    scoreFor: 0,
    scoreAgainst: 0,
    byGame: {},
    results: [],
  };

  for (const tournament of tournaments) {
    for (const round of tournament.bracket?.rounds ?? []) {
      for (const match of round) {
        if (match.status !== "finished" || !match.team1 || !match.team2)
          continue;
        const team1Registration = teams.get(match.team1.registrationId);
        const team2Registration = teams.get(match.team2.registrationId);
        if (!team1Registration && !team2Registration) continue;

        const isTeam1 = !!team1Registration;
        const ownTeam = isTeam1 ? match.team1 : match.team2;
        const opponent = isTeam1 ? match.team2 : match.team1;
        const ownScore = Number(isTeam1 ? match.score1 : match.score2);
        const opponentScore = Number(isTeam1 ? match.score2 : match.score1);
        const won = match.winner?.registrationId === ownTeam.registrationId;
        const game = tournament.game || "Jeu non précisé";

        stats.matchesPlayed++;
        stats.wins += won ? 1 : 0;
        stats.losses += won ? 0 : 1;
        stats.scoreFor += Number.isFinite(ownScore) ? ownScore : 0;
        stats.scoreAgainst += Number.isFinite(opponentScore)
          ? opponentScore
          : 0;

        if (!stats.byGame[game])
          stats.byGame[game] = {
            matchesPlayed: 0,
            wins: 0,
            losses: 0,
            scoreFor: 0,
            scoreAgainst: 0,
          };
        const gameStats = stats.byGame[game];
        gameStats.matchesPlayed++;
        gameStats.wins += won ? 1 : 0;
        gameStats.losses += won ? 0 : 1;
        gameStats.scoreFor += Number.isFinite(ownScore) ? ownScore : 0;
        gameStats.scoreAgainst += Number.isFinite(opponentScore)
          ? opponentScore
          : 0;
        stats.results.push({
          tournament: tournament.name,
          game,
          opponent: opponent.name,
          score: `${ownScore}-${opponentScore}`,
          result: won ? "Victoire" : "Défaite",
        });
      }
    }
  }
  return stats;
}
