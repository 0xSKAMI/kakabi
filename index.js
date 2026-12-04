const { Client, Events, GatewayIntentBits, GatewayOpcodes, Guild } = require('discord.js');
const { joinVoiceChannel, VoiceConnectionStatus, AudioPlayerStatus } = require('@discordjs/voice')
const { token, guild, channel } = require('./config.json');
const { data } = require('./utility/user.js');

const client = new Client({intents: [GatewayIntentBits.Guilds, GatewayOpcodes.VoiceStateUpdate] })

client.once(Events.ClientReady, (readyClient) => {
    console.log("Ready! Logged in as" + readyClient.user.tag);
});

async function createGuild(token) {
    guild = await client.guilds.fetch(guild);
    channel = await client.channels.fetch(channel);
    var groups = /* @__PURE__ */ new Map();
    groups.set("default", /* @__PURE__ */ new Map());
    const connection = await joinVoiceChannel({
	channelId: channel.id,
	guildId:  channel.guild.id,
	adapterCreator: channel.guild.voiceAdapterCreator,
    });

    return true;
}

client.login(token);

clients.Commands 

client.on(VoiceConnectionStatus.ClientReady, (oldState, newState) => {
    console.log('Connection is in the Ready state!');
});

client.on(AudioPlayerStatus.ClientReady, (oldState, newState) => {
    console.log('Audio is in the Ready state!'); 
});
