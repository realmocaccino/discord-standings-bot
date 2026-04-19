const { SlashCommandBuilder } = require('discord.js');
const { resetGroup } = require('../core/logic');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('reset')
    .setDescription('Reset a group')
    .addStringOption(opt =>
      opt.setName('group')
        .setDescription('Group A-H')
        .setRequired(true)),

  async execute(interaction) {
    const group = interaction.options.getString('group').toUpperCase();
    resetGroup(group);
    await interaction.reply(`Group ${group} reset.`);
  }
};