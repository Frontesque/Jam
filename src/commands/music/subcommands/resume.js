const jam = require("../../../handlers/player");

module.exports = {
    name: "resume",
    execute: async (interaction) => {
        const player = jam.state[interaction.member.voice.channel.guild.id]?.player;
        if (!player || player.state.status === "idle") return await interaction.reply("⚠️ Nothing is playing!");
        if (player.state.status === "paused") {
            player.unpause();
            return await interaction.reply("▶️ Resumed!");
        }
        return await interaction.reply("▶️ Already playing!");
    }
}