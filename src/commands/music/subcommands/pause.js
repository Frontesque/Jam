const jam = require("../../../handlers/player");

module.exports = {
    name: "pause",
    execute: async (interaction) => {
        const player = jam.state[interaction.member.voice.channel.guild.id]?.player;
        if (!player || player.state.status === "idle") return await interaction.reply("⚠️ Nothing is playing!");
        if (player.state.status === "paused") return await interaction.reply("⏸️ Already paused!");
        player.pause();
        await interaction.reply("⏸️ Paused!");
    }
}