const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "resume",
    execute: async (interaction) => {
        const player = jam.state[interaction.member.voice.channel.guild.id]?.player;
        if (!player || player.state.status === "idle") return await interaction.reply({ embeds: [embed("⚠️ Nothing is playing!")] });
        if (player.state.status === "paused") {
            player.unpause();
            return await interaction.reply({ embeds: [embed("▶️ Resumed!")] });
        }
        return await interaction.reply({ embeds: [embed("▶️ Already playing!")] });
    }
}