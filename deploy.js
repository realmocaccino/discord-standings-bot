const { REST, Routes } = require('discord.js');
const fs = require('fs');
const { applicationId, serverId, token } = require('./config.json');

const commands = [];
const commandFiles = fs.readdirSync('./commands');

for (const file of commandFiles) {
  const command = require(`./commands/${file}`);
  commands.push(command.data.toJSON());
}

const rest = new REST({ version: '10' }).setToken(token);

(async () => {
  await rest.put(
    Routes.applicationGuildCommands(applicationId, serverId),
    { body: commands }
  );

  console.log('Commands registered');
})();