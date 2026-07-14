const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

require("dotenv").config();

client.once('ready', async () => {
  console.log(`🔥 MakHub Command Bot ONLINE: ${client.user.tag}`);

  // Create /script command globally
  await client.application.commands.create({
    name: 'script',
    description: 'Get MakHub script'
  });

  console.log("✅ /script command created");
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === 'script') {
    await interaction.reply({
      content:
`🔥 **MakHub Script**

\`\`\`lua
--[[
WARNING: Heads up! This script has not been verified by ScriptBlox. Use at your own risk!
]]
loadstring(game:HttpGet('https://raw.githubusercontent.com/marc20021120/makhub/refs/heads/main/RiotCity'))()
\`\`\``
    });
  }
});

client.login(process.env.TOKEN);