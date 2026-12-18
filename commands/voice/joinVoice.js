const { SlashCommandBuilder } = require('discord.js');
const { token, guildId, channelId, clientId } = require('../../config.json');
const { joinVoiceChannel, getVoiceConnection } = require('@discordjs/voice')

module.exports = {
    data: new SlashCommandBuilder().setName('join').setDescription('joins voice channel'),
    async execute(interaction) {
        try{
            if (interaction.member.voice.channel){
                if(await getVoiceConnection(guildId)) {
                    const oldConnection = await getVoiceConnection(guildId);
                    oldConnection.destroy();
                }
                const newConnection = await joinVoiceChannel({
	            channelId: interaction.member.voice.channel.id,
	            guildId:  interaction.member.voice.channel.guild.id,
	            adapterCreator: interaction.member.voice.channel.guild.voiceAdapterCreator,
                    selfDeaf: false,
                });

                //TODO: Add voice connection destroy
	        await interaction.reply(
                    `Joined voice channel`,
	        );
            }else{
                await interaction.reply(
                    `Join voice channel first`,
	        );
            }
        }catch{
            await interaction.reply(
                `Something went wrong`,
	    );
        }
    },
}
