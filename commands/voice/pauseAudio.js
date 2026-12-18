const { SlashCommandBuilder } = require('discord.js');
const { guildId } = require('../../config.json');
const { getVoiceConnection } = require('@discordjs/voice')

module.exports = {
    data: new SlashCommandBuilder().setName('pause').setDescription('puases music'),
    async execute(interaction) {
        try{
            if(interaction.member.voice.channel != undefined){
                if(await getVoiceConnection(guildId)) {
                    const connection = await getVoiceConnection(guildId);
                    if(connection._state.subscription != undefined && connection._state.subscription.player != undefined && connection._state.subscription.player._state.status == "playing") {
                        connection._state.subscription.player.pause();
                        await interaction.reply(
                            `Music has been paused`,
	                );
                    }else{
                        await interaction.reply(
                            `Music is not playing`,
	                );
                    }
                }else{
                    await interaction.reply(
                        `Bot is not in voice channel`,
	            );
                }
            }else{
                await interaction.reply(
                    `Music is not playing to pause`,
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
