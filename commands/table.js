const { SlashCommandBuilder } = require('discord.js');
const { renderGroup } = require('../core/logic');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('table')
    .setDescription('Show standings')
    .addStringOption(opt =>
      opt.setName('group')
        .setDescription('Group A-H')
        .setRequired(true)),

  async execute(interaction) {
    const group = interaction.options.getString('group').toUpperCase();
    await interaction.reply(renderGroup(group));
  }
};