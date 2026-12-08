const { joinVoiceChannel, getVoiceConnection, createAudioPlayer, NoSubscriberBehavior, createAudioResource, StreamType } = require('@discordjs/voice');
const youtube = require('../sources/youtube');
const soundcloud = require('../sources/soundcloud');
const { embed } = require('./utils');
const fs = require("fs");

function source_for(url) {
    return [youtube, soundcloud].find(s => s.id_from_url(url) != null);
}

let state = {};
let queue = {};

class Track {
    constructor(url, interaction) {
        this.url = url;
        this.interaction = interaction;
    }
}

function leave(interaction) {
    //---   Clear Queue   ---//
    state[interaction.member.voice.channel.guild.id] = null;
    queue[interaction.member.voice.channel.guild.id] = new Array();

    //---   Kill Connection   ---//
    const connection = getVoiceConnection(interaction.member.voice.channel.guild.id);
    if (connection) {
        connection.destroy();
    }
}

function join_voice(interaction) {
    const channel = interaction.member.voice.channel;
    if (!channel) {
        interaction.reply({ embeds: [embed('You need to join a voice channel first!')] }); // this should use 'await' but there aren't any lifecycle issues currently.
        return false;
    };
    const connection = joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator,
    });
    
    connection.on('stateChange', (oldState, newState) => {
        console.log(`[Connection] "${oldState.status}" -> "${newState.status}"`);
        if (newState.status === "disconnected") leave(interaction); // Destroys the connection when the bot is disconnected
    });
    connection.on('error', err => {
        console.log("[Connection]", err);
        leave(interaction);
    });

    return true;
}

function join_voice_if_required(interaction) {
    if (getVoiceConnection(interaction.member.voice.channel.guild.id)) {
        return true // Connection already exists for this server
    };
    return join_voice(interaction); // Create new connection for this server
}

function play_from_file(player, source_file) {
    console.log("[JAM]", "Playing:", source_file);
    const resource = createAudioResource(fs.createReadStream(source_file), { inputType: StreamType.OggOpus });
    player.play(resource);
}

async function play_next_in_queue(interaction, player) {
    const server_queue = get_queue(interaction);
    if (server_queue.length == 0) {
        interaction.channel.send(`👋 Queue ended, bye!`);
        return leave(interaction)
    };
    const next_song = server_queue[0];
    try {
        const source = source_for(next_song.url);
        const file = await source.download_or_cached(next_song.url, next_song.interaction);
        const meta = await source.metadata(next_song.url).catch(() => null);
        const display = meta?.title ? (meta.artist ? `${meta.title} by ${meta.artist}` : meta.title) : source.normalize_url(next_song.url);
        next_song.interaction.editReply({ embeds: [embed("▶️ Playing", display)] }).catch(() => {});
        play_from_file(player, file);
    } catch (err) {
        console.error("[JAM] Failed to load song:", err);
        next_song.interaction.editReply({ embeds: [embed("❌ An error occurred while downloading this song.")] }).catch(() => {});
        server_queue.shift(); // Skip the failed song, even when looping
        return play_next_in_queue(interaction, player);
    }
}

async function create_player(interaction) {
    //---   Get Connection   ---//
    join_voice_if_required(interaction);
    await new Promise(r => setTimeout(r, 500));
    const connection = getVoiceConnection(interaction.member.voice.channel.guild.id);

    //---   Create Player   ---//
    const player = createAudioPlayer({
        behaviors: { noSubscriber: NoSubscriberBehavior.Stop, },
    });

    player.on('stateChange', (oldState, newState) => {
        console.log(`[Player] "${oldState.status}" -> "${newState.status}"`);
        if (newState.status == "idle") {
            if (state[interaction.member.voice.channel.guild.id]?.loop != true) { // Only play *next* song if loop is not enabled
                queue[interaction.member.voice.channel.guild.id].shift(); // Shift queue
            }
            play_next_in_queue(interaction, player);
        }
    });
    player.on('error', err => console.log(err));
    connection.subscribe(player);
    state[interaction.member.voice.channel.guild.id] = {}; // Create State Object
    state[interaction.member.voice.channel.guild.id].player = player;
    play_next_in_queue(interaction, player);
}

function add_to_queue(interaction, url) {
    const guild_id = interaction.member.voice.channel.guild.id;
    if (!queue[guild_id]) queue[guild_id] = new Array();
    queue[guild_id].push(new Track(url, interaction));
}

function get_queue(interaction) {
    const guild_id = interaction.member.voice.channel.guild.id;
    return queue[guild_id];
}

async function track_description(url) {
    if (!url) return null;
    const source = source_for(url);
    if (!source) return null;
    const meta = await source.metadata(url).catch(() => null);
    return meta?.title ? (meta.artist ? `${meta.title} by ${meta.artist}` : meta.title) : source.normalize_url(url);
}

module.exports = {
    join_voice,
    join_voice_if_required,
    create_player,
    add_to_queue,
    get_queue,
    play_next_in_queue,
    source_for,
    track_description,
    leave,
    queue,
    state,
}