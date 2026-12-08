const jam = require("../../../handlers/player");
const { embed } = require("../../../handlers/utils");

module.exports = {
    name: "skip",
    execute: async (interaction) => {
        const player = jam.state[interaction.member.voice.channel.guild.id].player;
        jam.queue[interaction.member.voice.channel.guild.id].shift();
        jam.play_next_in_queue(interaction, player);
        await interaction.reply({ embeds: [embed("⏩ Skipped!")] })
    }
}