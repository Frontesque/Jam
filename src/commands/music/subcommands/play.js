const { MessageFlags } = require('discord.js');
const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "play",
    execute: async (interaction) => {
        const query = interaction.options.getString('song');
        if (!jam.source_for(query)) return await interaction.reply({ embeds: [embed("⚠️ Please provide a valid YouTube or SoundCloud url.")], flags: MessageFlags.Ephemeral });
        console.log("[JAM] /play:", query);

        //---   Queue or Play   ---//
        jam.add_to_queue(interaction, query);
        await interaction.reply({ embeds: [embed("📃 Added to the queue!", query)] });
        if (jam.get_queue(interaction).length > 1) return;

        //---   Play   ---//
        await jam.create_player(interaction);
    }
}