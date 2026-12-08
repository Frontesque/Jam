const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "loop",
    execute: async (interaction) => {
        const guild_id = interaction.member.voice.channel.guild.id;
        const current = jam.queue[guild_id]?.[0];
        const description = await jam.track_description(current?.url);
        if (jam.state[guild_id].loop == true) {
            jam.state[guild_id].loop = false;
            await interaction.reply({ embeds: [embed("▶️ Loop Disabled!", description)] })
        } else {
            jam.state[guild_id].loop = true;
            await interaction.reply({ embeds: [embed("🔂 Loop Enabled!", description)] })
        }
    }
}