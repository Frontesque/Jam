const jam = require("../../../handlers/player");

module.exports = {
    name: "queue",
    execute: async (interaction) => {
        const queue = jam.get_queue(interaction);
        if (!queue || queue.length === 0) return interaction.reply("📃 The queue is empty!");
        await interaction.reply(`Now Playing: ${queue.map(track => track.url).join("\n")}`);
    }
}