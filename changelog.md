# 0.7.0
+ Upgrade dependencies
+ Fix lifecycle issues
+ Fix issues with the bot crashing without proper recovery
+ Reorganize internal modules into `src/handlers/` and `src/sources/`
+ Fix `/music queue` displaying `[object Object]`
+ Add `/music pause` and `/music resume`
+ Convert command responses to embeds
+ Embed titles show the action, descriptions show track info
+ Show track metadata (title/artist) instead of raw links in playback responses

# 0.6.0
+ Upgrade dependencies
+ Add SoundCloud support
+ Add `--js-runtimes node` option to the yt-dlp command
+ Add example systemd service (`jam.example.service`)
+ Improve bot startup
+ Improve error handling
+ Clean up cache files on failure

# 0.5.1
+ Player status optimizations

# 0.5.0
+ Upgrade `@discordjs/voice` to 0.19 and add `@snazzah/davey` for encrypted voice (E2EE)
+ Upgrade `dotenv`
+ Show download/conversion progress via interaction replies
+ Extract audio with yt-dlp (`-x`) and normalize YouTube URLs

# 0.4.2
+ Improve logging

# 0.4.1
+ Cut dependencies: remove `fluent-ffmpeg` and `libsodium-wrappers`

# 0.4.0
+ Upgrade dependencies
+ Add `/music skip`
+ Add `/music loop`
+ Add support for `music.youtube.com` links
+ Add support for `youtu.be` links
+ Fix `/music stop` from crashing the bot

# 0.3.3
+ Update how the bot leaves: clear the queue and destroy the voice connection

# 0.3.2
+ Announce when the queue ends

# 0.3.1
+ Fix crashing at end of queue

# 0.3.0
+ Add `/music queue` and song queuing

# 0.2.0
+ Upgrade dependencies
+ Add `/music stop`
+ Cache downloaded audio to avoid re-downloading

# 0.1.0
+ Initial release: `/music play` for YouTube URLs
+ Slash command structure with auto-registration
+ Download audio with yt-dlp and convert with ffmpeg
+ Add `/jam` info command
