<script setup>
import { computed, ref, watch } from "vue";
import { listPlayers, getPlayerStats } from "../data/playerStats.js";

const props = defineProps({
  registrations: { type: Array, required: true },
  tournaments: { type: Array, required: true },
});
const players = computed(() => listPlayers(props.registrations));
const selectedPlayer = ref("");
watch(players, (list) => {
  if (!list.includes(selectedPlayer.value)) selectedPlayer.value = list[0] ?? "";
}, { immediate: true });
const stats = computed(() =>
  selectedPlayer.value
    ? getPlayerStats(selectedPlayer.value, props.registrations, props.tournaments)
    : null,
);
const hasStats = computed(() => !!stats.value && stats.value.matchesPlayed > 0);

function csvCell(value) {
  return `"${String(value ?? "").replaceAll('"', '""')}"`;
}
function exportCsv() {
  if (!stats.value) return;
  const rows = [
    ["Joueur", stats.value.player],
    ["Matchs joués", stats.value.matchesPlayed],
    ["Victoires", stats.value.wins],
    ["Défaites", stats.value.losses],
    ["Points/marque pour", stats.value.scoreFor],
    ["Points/marque contre", stats.value.scoreAgainst],
    [],
    ["Tournoi", "Jeu", "Adversaire", "Score", "Résultat"],
    ...stats.value.results.map((r) => [r.tournament, r.game, r.opponent, r.score, r.result]),
  ];
  const csv = "\uFEFF" + rows.map((row) => row.map(csvCell).join(";")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `statistiques-${stats.value.player.replace(/[^a-z0-9_-]/gi, "_")}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
async function copyStats() {
  if (!stats.value) return;
  const s = stats.value;
  const lines = [
    `Statistiques de ${s.player}`,
    `Matchs joués : ${s.matchesPlayed}`,
    `Victoires : ${s.wins}`,
    `Défaites : ${s.losses}`,
    `Points/marque pour : ${s.scoreFor}`,
    `Points/marque contre : ${s.scoreAgainst}`,
    ...Object.entries(s.byGame).map(([game, g]) =>
      `${game} : ${g.matchesPlayed} matchs, ${g.wins} victoires, ${g.losses} défaites, ${g.scoreFor}-${g.scoreAgainst}`,
    ),
  ];
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    copyMessage.value = "Statistiques copiées.";
  } catch {
    copyMessage.value = "Copie impossible dans ce navigateur. Utilisez l’export CSV.";
  }
}
const copyMessage = ref("");
</script>

<template>
  <section class="panel">
    <h2>Statistiques des joueurs</h2>
    <p class="hint">Les résultats sont calculés automatiquement à partir des scores validés dans les brackets.</p>

    <p v-if="players.length === 0" class="empty">
      Aucun joueur inscrit dans une équipe validée pour le moment.
    </p>
    <template v-else>
      <label for="player-select">Choisir un joueur</label>
      <select id="player-select" v-model="selectedPlayer" class="player-select">
        <option v-for="player in players" :key="player" :value="player">{{ player }}</option>
      </select>

      <template v-if="stats && hasStats">
        <div class="stat-grid">
          <article class="stat"><span>Matchs joués</span><strong>{{ stats.matchesPlayed }}</strong></article>
          <article class="stat"><span>Victoires</span><strong>{{ stats.wins }}</strong></article>
          <article class="stat"><span>Défaites</span><strong>{{ stats.losses }}</strong></article>
          <article class="stat"><span>Score pour / contre</span><strong>{{ stats.scoreFor }} / {{ stats.scoreAgainst }}</strong></article>
        </div>

        <h3>Statistiques par jeu</h3>
        <p v-for="(game, name) in stats.byGame" :key="name" class="game-stat">
          <strong>{{ name }}</strong> — {{ game.matchesPlayed }} matchs ·
          {{ game.wins }} victoires · {{ game.losses }} défaites ·
          score {{ game.scoreFor }}-{{ game.scoreAgainst }}
        </p>

        <h3>Historique des matchs</h3>
        <p v-if="!stats.results.length" class="empty">Aucun match terminé.</p>
        <ul v-else class="results-list">
          <li v-for="(result, index) in stats.results" :key="`${result.tournament}-${index}`">
            <span><strong>{{ result.tournament }}</strong> · {{ result.game }} · contre {{ result.opponent }}</span>
            <span :class="result.result === 'Victoire' ? 'win' : 'loss'">{{ result.result }} ({{ result.score }})</span>
          </li>
        </ul>
        <div class="export-actions">
          <button class="button" type="button" @click="exportCsv">Exporter en CSV</button>
          <button class="button button-ghost" type="button" @click="copyStats">Copier les statistiques</button>
        </div>
        <p v-if="copyMessage" class="hint" role="status">{{ copyMessage }}</p>
      </template>
      <p v-else class="empty" role="status">
        Aucune statistique disponible pour {{ selectedPlayer }} : aucun match terminé n’a encore été enregistré.
      </p>
    </template>
  </section>
</template>

<style scoped>
.hint { color: var(--text-soft); }
.player-select { display: block; width: 100%; max-width: 420px; margin: .4rem 0 1rem; padding: .65rem; border: 1px solid var(--border-strong); border-radius: 6px; background: var(--field); color: var(--text); font: inherit; }
.stat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: .75rem; margin: 1rem 0; }
.stat { padding: 1rem; border: 1px solid var(--border); border-radius: 8px; background: var(--field); display: grid; gap: .25rem; }
.stat span { color: var(--text-soft); font-size: .9rem; }
.stat strong { font-size: 1.5rem; }
.game-stat { color: var(--text-soft); }
.results-list { list-style: none; padding: 0; display: grid; gap: .5rem; }
.results-list li { display: flex; justify-content: space-between; gap: 1rem; padding: .75rem; border: 1px solid var(--border); border-radius: 6px; }
.win { color: var(--success); font-weight: 600; white-space: nowrap; }
.loss { color: var(--error); font-weight: 600; white-space: nowrap; }
.export-actions { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1rem; }
@media (max-width: 600px) { .results-list li { flex-direction: column; } }
</style>
