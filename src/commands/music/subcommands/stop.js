const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "stop",
    execute: async (interaction) => {
        jam.leave(interaction);
        await interaction.reply({ embeds: [embed("💨 *poof*")] })
    }
}