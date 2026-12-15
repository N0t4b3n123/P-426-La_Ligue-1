// One favorite per (spectator, tournament, team registration).
export function getFavoriteTeams(favorites, account) {
  if (account?.role !== "spectator" || account.id == null) return [];
  return favorites.filter((favorite) => favorite.userId === account.id);
}

export function isFavoriteTeam(favorites, account, tournamentId, teamId) {
  return getFavoriteTeams(favorites, account).some(
    (favorite) => favorite.tournamentId === tournamentId &&
      favorite.teamRegistrationId === teamId,
  );
}

export function addFavoriteTeam(favorites, account, tournamentId, team) {
  if (account?.role !== "spectator" || account.id == null ||
      tournamentId == null || team?.id == null || !team.name) {
    return false;
  }
  if (isFavoriteTeam(favorites, account, tournamentId, team.id)) return false;

  favorites.push({
    userId: account.id,
    tournamentId,
    teamRegistrationId: team.id,
    teamName: team.name,
  });
  return true;
}

export function removeFavoriteTeam(favorites, account, tournamentId, teamId) {
  if (account?.role !== "spectator" || account.id == null) return false;
  const index = favorites.findIndex(
    (favorite) => favorite.userId === account.id &&
      favorite.tournamentId === tournamentId &&
      favorite.teamRegistrationId === teamId,
  );
  if (index === -1) return false;
  favorites.splice(index, 1);
  return true;
}
