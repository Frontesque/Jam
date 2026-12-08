const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "queue",
    execute: async (interaction) => {
        const queue = jam.get_queue(interaction);
        if (!queue || queue.length === 0) return await interaction.reply({ embeds: [embed("📃 The queue is empty!")] });
        await interaction.reply({ embeds: [embed(`Now Playing: ${queue.map(track => track.url).join("\n")}`)] });
    }
}