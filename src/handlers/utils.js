const { EmbedBuilder } = require('discord.js');

function ran(length) {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const charactersLength = characters.length;
  let counter = 0;
  while (counter < length) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
    counter += 1;
  }
  return result;
}

function embed(description) {
  return new EmbedBuilder()
    .setColor(process.env.PRIMARY_COLOR)
    .setDescription(description);
}

module.exports = {
  ran,
  embed,
};