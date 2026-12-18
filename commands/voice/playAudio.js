const { spawn } = require('child_process');
const { SlashCommandBuilder } = require('discord.js');
const { guildId } = require('../../config.json');
const { createAudioPlayer, createAudioResource, getVoiceConnection, AudioPlayerStatus } = require('@discordjs/voice')
const { data } = require("./joinVoice.js"); 

module.exports = {
    data: new SlashCommandBuilder().setName('play').setDescription('plays audio in voice channel'),
    async execute(interaction){
        try {
            const connection = await getVoiceConnection(guildId);
            if(connection) {
                const stream = spawn('yt-dlp', [
                    '-f', 'bestaudio',
                    '--no-part',
                    '-o', '-',
                    '',
                ]);
                
                const resource = createAudioResource(stream.stdout, { inlineVolume: true });
                const player = createAudioPlayer();
                
                if(connection){
                    connection.subscribe(player);
                    player.play(resource);
                }
                await interaction.reply(
                    `Playing music`,
	        );
                //TODO: Destroy audio player
                player.on(AudioPlayerStatus.Playing, () => {
	            console.log('The audio player has started playing!');
                });
            }else{
                await interaction.reply(
                    `Bot could not detect voice channel`,
	        );
            }
        }catch(err){
            console.log(err);
            await interaction.reply(
                `Something went wrong`,
	    );
        }
    },
}
