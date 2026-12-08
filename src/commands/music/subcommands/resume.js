const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "resume",
    execute: async (interaction) => {
        const guild_id = interaction.member.voice.channel.guild.id;
        const player = jam.state[guild_id]?.player;
        if (!player || player.state.status === "idle") return await interaction.reply({ embeds: [embed("⚠️ Nothing is playing!")] });
        const description = await jam.track_description(jam.queue[guild_id]?.[0]?.url);
        if (player.state.status === "paused") {
            player.unpause();
            return await interaction.reply({ embeds: [embed("▶️ Resumed!", description)] });
        }
        return await interaction.reply({ embeds: [embed("▶️ Already playing!", description)] });
    }
}