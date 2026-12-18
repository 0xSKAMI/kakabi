const { SlashCommandBuilder } = require('discord.js');
const { guildId } = require('../../config.json');
const { getVoiceConnection } = require('@discordjs/voice')

module.exports = {
    data: new SlashCommandBuilder().setName('leave').setDescription('leaves voice channel'),
    async execute(interaction) {
        try{
            if(await getVoiceConnection(guildId)) {
                const oldConnection = await getVoiceConnection(guildId);
                oldConnection.destroy();
                await interaction.reply(
                    `Left voice channel`,
	        );
            }else{
                await interaction.reply(
                    `No voice channel to leave`,
	        );
            }
        }catch{
            await interaction.reply(
                `Something went wrong`,
	    );
        }
    },
}
