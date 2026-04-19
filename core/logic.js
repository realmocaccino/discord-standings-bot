const { load, save } = require("./standings");

let standings = load();

const groups = ["A","B","C","D","E","F","G","H"];

for (const g of groups) {
  if (!standings[g]) {
    standings[g] = {};
  }
}

function ensurePlayer(groupTable, name) {
  if (!groupTable[name]) {
    groupTable[name] = {
      name,
      points: 0,
      matches: 0
    };
  }
}

function parseResult(input) {
  const match = input.match(/(.+?)\s+(\d+)x(\d+)\s+(.+)/i);
  if (!match) return null;

  return {
    player1: match[1].trim().toLowerCase(),
    score1: parseInt(match[2]),
    score2: parseInt(match[3]),
    player2: match[4].trim().toLowerCase()
  };
}

function updateStandings({ group, player1, player2, score1, score2 }) {
  if (!standings[group]) {
    standings[group] = {}; // 🔥 critical safeguard
  }

  const groupTable = standings[group];

  ensurePlayer(groupTable, player1);
  ensurePlayer(groupTable, player2);

  groupTable[player1].points += score1;
  groupTable[player2].points += score2;

  groupTable[player1].matches++;
  groupTable[player2].matches++;

  save(standings);
}

function getRanking(group) {
  return Object.values(standings[group])
    .sort((a, b) => b.points - a.points);
}

function renderGroup(group) {
  const ranking = getRanking(group);

  if (!ranking.length) return `Group ${group} is empty.`;

  let out = `**Group ${group}**\n`;

  ranking.forEach((p, i) => {
    out += `${i + 1}. ${p.name} — ${p.points} pts (${p.matches} matches)\n`;
  });

  return out;
}

function resetGroup(group) {
  standings[group] = {};
  save(standings);
}

module.exports = {
  parseResult,
  updateStandings,
  renderGroup,
  resetGroup
};