const fs = require('node:fs');
const path = require('node:path');
const { Client, Events, GatewayIntentBits, Collection, GatewayOpcodes, Guild, REST, Routes } = require('discord.js');
const { joinVoiceChannel, VoiceConnectionStatus, AudioPlayerStatus } = require('@discordjs/voice')
const { token, guildId, channelId, clientId } = require('./config.json');
const { data } = require('./commands/voice/joinVoice.js');

const client = new Client({intents: [GatewayIntentBits.Guilds, GatewayOpcodes.VoiceStateUpdate, GatewayIntentBits.GuildVoiceStates] })

client.once(Events.ClientReady, (readyClient) => {
    console.log("Ready! Logged in as" + readyClient.user.tag);
});

client.commands = new Collection();

const foldersPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(foldersPath);

for(const folder of commandFolders){
    const commandsPath = path.join(foldersPath, folder);
    const commandFiles = fs.readdirSync(commandsPath).filter((file) => file.endsWith('.js'));
    for(const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
	const command = require(filePath);

	if ('data' in command && 'execute' in command) {
	    client.commands.set(command.data.name, command);
	} else {
	    console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
	}
    }
}

client.login(token);

client.on(Events.InteractionCreate, async (interaction) => {
    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
	console.error(`No command matching ${interaction.commandName} was found.`);
	return;
    }

    try {
	await command.execute(interaction);
    } catch (error) {
	console.error(error);
	if (interaction.replied || interaction.deferred) {
	    await interaction.followUp({
		content: 'There was an error while executing this command!',
		flags: MessageFlags.Ephemeral,
	    });
	} else {
	    await interaction.reply({
		content: 'There was an error while executing this command!',
		flags: MessageFlags.Ephemeral,
	    });
	}
    }    
});

client.on(VoiceConnectionStatus.ClientReady, (oldState, newState) => {
    console.log('Connection is in the Ready state!');
});

client.on(AudioPlayerStatus.ClientReady, (oldState, newState) => {
    console.log('Audio is in the Ready state!'); 
});
