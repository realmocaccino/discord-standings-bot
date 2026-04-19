const { SlashCommandBuilder } = require('discord.js');
const { updateStandings, renderGroup } = require('../core/logic');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('score')
    .setDescription('Register a match score')
    .addStringOption(opt =>
      opt.setName('group')
        .setDescription('Group A-H')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('player1')
        .setDescription('First player')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('score')
        .setDescription('Format: 2-1')
        .setRequired(true)
    )
    .addStringOption(opt =>
      opt.setName('player2')
        .setDescription('Second player')
        .setRequired(true)
    ),

  async execute(interaction) {
    const group = interaction.options.getString('group').toUpperCase();
    const player1 = interaction.options.getString('player1').toLowerCase();
    const player2 = interaction.options.getString('player2').toLowerCase();
    const scoreInput = interaction.options.getString('score');

    // ✅ parse score (2-1)
    const match = scoreInput.match(/^(\d+)-(\d+)$/);

    if (!match) {
      return interaction.reply("Invalid score format. Use: 2-1");
    }

    const score1 = parseInt(match[1]);
    const score2 = parseInt(match[2]);

    // optional validation (your rule: 0–2)
    if (score1 > 2 || score2 > 2) {
      return interaction.reply("Score must be between 0 and 2.");
    }

    updateStandings({
      group,
      player1,
      player2,
      score1,
      score2
    });

    await interaction.reply(renderGroup(group));
  }
};