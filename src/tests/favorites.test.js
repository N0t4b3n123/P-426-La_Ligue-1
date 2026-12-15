// US Spectator — Ajouter une équipe aux favoris
import { test } from "node:test";
import assert from "node:assert/strict";
import { authenticate } from "../data/accounts.js";
import { addFavoriteTeam, getFavoriteTeams, isFavoriteTeam, removeFavoriteTeam } from "../data/favorites.js";
import { loadList, saveList, STORAGE_KEYS } from "../data/storage.js";

const spectator = authenticate("spectator", "spec123");
const other = authenticate("spectator2", "spec456");
const team = { id: 11, name: "Team A" };
const secondTeam = { id: 12, name: "Team B" };
const tournamentId = 7;

const fakeStorage = () => {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
  };
};

test("BDD 1 — ajouter une équipe aux favoris", () => {
  const favorites = [];
  assert.equal(addFavoriteTeam(favorites, spectator, tournamentId, team), true);
  assert.equal(getFavoriteTeams(favorites, spectator).length, 1);
  assert.equal(getFavoriteTeams(favorites, spectator)[0].teamName, team.name);
});

test("BDD 2 — le favori est enregistré et associé au compte après rechargement", () => {
  const favorites = [];
  const storage = fakeStorage();
  addFavoriteTeam(favorites, spectator, tournamentId, team);
  saveList("favorites", favorites, storage);
  assert.ok(storage.getItem(STORAGE_KEYS.favorites));
  const reloaded = loadList("favorites", [], storage);
  assert.equal(reloaded[0].userId, spectator.id);
  assert.equal(reloaded[0].teamRegistrationId, team.id);
  assert.deepEqual(getFavoriteTeams(reloaded, other), []);
});

test("BDD 3 — empêcher les doublons sans bloquer un autre compte", () => {
  const favorites = [];
  assert.equal(addFavoriteTeam(favorites, spectator, tournamentId, team), true);
  assert.equal(addFavoriteTeam(favorites, spectator, tournamentId, team), false);
  assert.equal(favorites.length, 1);
  assert.equal(addFavoriteTeam(favorites, other, tournamentId, team), true);
  assert.equal(favorites.length, 2);
});

test("BDD 4 — retirer une équipe de ses favoris et conserver ceux des autres", () => {
  const favorites = [];
  const storage = fakeStorage();
  addFavoriteTeam(favorites, spectator, tournamentId, team);
  addFavoriteTeam(favorites, other, tournamentId, team);
  assert.equal(removeFavoriteTeam(favorites, spectator, tournamentId, team.id), true);
  assert.equal(removeFavoriteTeam(favorites, spectator, tournamentId, team.id), false);
  saveList("favorites", favorites, storage);
  const reloaded = loadList("favorites", [], storage);
  assert.deepEqual(getFavoriteTeams(reloaded, spectator), []);
  assert.equal(getFavoriteTeams(reloaded, other).length, 1);
  assert.equal(addFavoriteTeam(reloaded, spectator, tournamentId, team), true);
});

test("BDD 5 — identifier les équipes favorites dans la liste", () => {
  const favorites = [];
  addFavoriteTeam(favorites, spectator, tournamentId, team);
  assert.equal(isFavoriteTeam(favorites, spectator, tournamentId, team.id), true);
  assert.equal(isFavoriteTeam(favorites, spectator, tournamentId, secondTeam.id), false);
  assert.equal(isFavoriteTeam(favorites, other, tournamentId, team.id), false);
  assert.equal(isFavoriteTeam(favorites, spectator, 8, team.id), false);
});

test("BDD 6 — consulter uniquement les favoris de son compte", () => {
  const favorites = [];
  addFavoriteTeam(favorites, spectator, tournamentId, team);
  addFavoriteTeam(favorites, spectator, tournamentId, secondTeam);
  addFavoriteTeam(favorites, other, tournamentId, team);
  assert.deepEqual(getFavoriteTeams(favorites, spectator).map((f) => f.teamRegistrationId), [team.id, secondTeam.id]);
  assert.equal(getFavoriteTeams(favorites, other).length, 1);
  assert.deepEqual(getFavoriteTeams(favorites, null), []);
});

test("Les favoris sont réservés aux spectateurs connectés", () => {
  const favorites = [];
  const organizer = authenticate("organizer", "org123");
  const captain = authenticate("captain", "cap123");
  addFavoriteTeam(favorites, spectator, tournamentId, team);
  for (const account of [null, organizer, captain]) {
    assert.equal(addFavoriteTeam(favorites, account, tournamentId, secondTeam), false);
    assert.equal(removeFavoriteTeam(favorites, account, tournamentId, team.id), false);
    assert.deepEqual(getFavoriteTeams(favorites, account), []);
  }
  assert.equal(favorites.length, 1);
});
