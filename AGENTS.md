# AGENTS.md

Jam: a self-contained Discord music bot (discord.js v14, @discordjs/voice). Plain CommonJS Node (`require`, no `"type": "module"`), no build step, no TypeScript, no lint/format/test framework, no CI. The only npm script is `start`.

## Commands

- Install: `npm ci`
- Run: `npm start` — **must be run from the repo root**: the yt-dlp binary path (`./yt-dlp`) and cache dirs are resolved relative to the process CWD, not the module location.
- Tests: none automated. `tests/` holds ad-hoc scripts, e.g. `node tests/youtube_ids.js`.

## Environment & external dependencies

- Copy `.env.example` → `.env`. Loaded by dotenv in `src/index.js`. Required: `TOKEN` (bot login), `CLIENT_ID` (slash-command registration). Optional: `PRIMARY_COLOR` (embed color). Without `TOKEN` the bot logs an error and exits.
- Not in package.json but required on the host:
  - `ffmpeg` — spawned as a child process to convert downloads to Opus/Ogg (`src/commands/music/subcommands/_ffmpeg.js`).
  - `yt-dlp` — downloaded from GitHub **on every startup** by `yt-dlp-wrap` (`_youtube.js` `initialize()`), so the bot needs internet at boot. Gitignored.
  - yt-dlp is invoked with `--js-runtimes node`, so Node must be on PATH wherever the bot runs (matters for the systemd deployment).

## Architecture

- Command auto-discovery: `src/handlers/command_handler.js` and `command_register.js` scan `src/commands/<category>/*.js` **one level deep** and register any file exporting `{ data, execute }`. Adding a file there + restarting makes it a live slash command.
- `src/commands/music/subcommands/` is NOT auto-scanned; `music.js` requires its subcommand files manually. Files prefixed `_` are internal helpers (`_youtube`, `_soundcloud`, `_ffmpeg`, `_player`).
- Every startup re-PUTs all commands globally via REST (`Routes.applicationCommands`), so command-definition changes take effect on restart but global propagation can be slow.
- Playback pipeline: `_youtube.js`/`_soundcloud.js` download bestaudio via yt-dlp → `_ffmpeg.js` converts to Opus-in-Ogg → `_player.js` streams the file with `StreamType.OggOpus`. If you change the ffmpeg output format, keep the player's `StreamType` in sync.
- Audio cache: `cache/youtube/` and `cache/soundcloud/`, filenames `<id>_jamcache_<random>.ogg`. Cache hits match on the filename prefix before `_jamcache_`; delete cache files to force a re-download.
- Per-guild playback state is module-level in-memory (`queue`/`state` in `_player.js`) — lost on restart.
- Voice E2EE uses `@snazzah/davey` native bindings (platform-specific optional deps); install dependencies on the platform you deploy to.

## Deployment

- `jam.example.service`: systemd unit that runs `node .` from `WorkingDirectory=/home/jam/jam` (the CWD requirement above applies).
