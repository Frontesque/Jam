const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "skip",
    execute: async (interaction) => {
        const guild_id = interaction.member.voice.channel.guild.id;
        const player = jam.state[guild_id].player;
        const skipped = jam.queue[guild_id]?.[0];
        const description = await jam.track_description(skipped?.url);
        jam.queue[guild_id].shift();
        jam.play_next_in_queue(interaction, player);
        await interaction.reply({ embeds: [embed("⏩ Skipped!", description)] })
    }
}