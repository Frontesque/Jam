const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "loop",
    execute: async (interaction) => {
        if (jam.state[interaction.member.voice.channel.guild.id].loop == true) {
            jam.state[interaction.member.voice.channel.guild.id].loop = false;
            await interaction.reply({ embeds: [embed("▶️ Loop Disabled!")] })
        } else {
            jam.state[interaction.member.voice.channel.guild.id].loop = true;
            await interaction.reply({ embeds: [embed("🔂 Loop Enabled!")] })
        }
    }
}