const jam = require("../../../handlers/player");

module.exports = {
    name: "loop",
    execute: async (interaction) => {
        if (jam.state[interaction.member.voice.channel.guild.id].loop == true) {
            jam.state[interaction.member.voice.channel.guild.id].loop = false;
            await interaction.reply("▶️ Loop Disabled!")
        } else {
            jam.state[interaction.member.voice.channel.guild.id].loop = true;
            await interaction.reply("🔂 Loop Enabled!")
        }
    }
}