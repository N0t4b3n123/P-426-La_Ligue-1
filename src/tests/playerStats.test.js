import test from "node:test";
import assert from "node:assert/strict";
import { listPlayers, getPlayerStats } from "../data/playerStats.js";

const registrations = [
  { id: 10, status: "accepted", teamName: "Blue", players: [" Alice ", "Bob"] },
  { id: 11, status: "accepted", teamName: "Red", players: ["Chloé", "Dan"] },
  { id: 12, status: "pending_validation", teamName: "Waiting", players: ["Eve"] },
];
const tournaments = [{
  name: "Cup", game: "Rocket League",
  bracket: { rounds: [[
    { id: "m1", status: "finished", team1: { registrationId: 10, name: "Blue" },
      team2: { registrationId: 11, name: "Red" }, score1: 3, score2: 1,
      winner: { registrationId: 10 } },
  ]] },
}];

test("listPlayers only returns players from accepted registrations", () => {
  assert.deepEqual(listPlayers(registrations), ["Alice", "Bob", "Chloé", "Dan"]);
});

test("player stats aggregate completed match results and game score", () => {
  const stats = getPlayerStats("alice", registrations, tournaments);
  assert.equal(stats.matchesPlayed, 1);
  assert.equal(stats.wins, 1);
  assert.equal(stats.losses, 0);
  assert.equal(stats.scoreFor, 3);
  assert.equal(stats.scoreAgainst, 1);
  assert.equal(stats.byGame["Rocket League"].matchesPlayed, 1);
});

test("players without completed matches receive zero stats", () => {
  const stats = getPlayerStats("Bob", registrations, []);
  assert.equal(stats.matchesPlayed, 0);
  assert.equal(stats.wins, 0);
  assert.deepEqual(stats.results, []);
});
