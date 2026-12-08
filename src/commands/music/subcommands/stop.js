const jam = require("../../../handlers/player");

module.exports = {
    name: "stop",
    execute: async (interaction) => {
        jam.leave(interaction);
        await interaction.reply("💨 *poof*")
    }
}