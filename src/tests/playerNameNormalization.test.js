import test from "node:test";
import assert from "node:assert/strict";
import { getPlayerStats } from "../data/playerStats.js";

test("player lookup treats repeated whitespace as a single space", () => {
  const registrations = [{
    id: 42,
    status: "accepted",
    players: ["Jean   Dupont"],
  }];
  const tournaments = [{
    name: "Tournoi",
    game: "Échecs",
    bracket: { rounds: [[{
      status: "finished",
      team1: { registrationId: 42, name: "Équipe A" },
      team2: { registrationId: 99, name: "Équipe B" },
      score1: 2,
      score2: 1,
      winner: { registrationId: 42 },
    }]] },
  }];

  const stats = getPlayerStats("Jean Dupont", registrations, tournaments);
  assert.equal(stats.matchesPlayed, 1);
  assert.equal(stats.wins, 1);
});
