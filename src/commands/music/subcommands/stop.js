const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "stop",
    execute: async (interaction) => {
        const guild_id = interaction.member.voice.channel.guild.id;
        const current = jam.queue[guild_id]?.[0];
        const description = await jam.track_description(current?.url);
        jam.leave(interaction);
        await interaction.reply({ embeds: [embed("💨 *poof*", description)] })
    }
}