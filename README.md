# Radio Raccoon

Discord music bot using a native pipeline — direct voice using @discordjs/voice + FFmpeg/Opus for higher quality and full control

## Project Map

![Project Map](docs/ProjectMapDiagram.png)

For more diagrams (architecture, sequences, data flow), see `docs/`.

## Features
- Play from YouTube (URL or search)
- Slash commands: `/play`, `/pause`, `/resume`, `/skip [track_no]`, `/stop`, `/clear`, `/queue`
- Configurable native encoder (bitrate/sample rate/channels)

## Tech Stack
- Node.js 26, discord.js v14
- Voice: @discordjs/voice, prism-media, FFmpeg, Opus
- Sources: play-dl (YouTube & tokenless Spotify metadata), yt-dlp fallback
- Optional: Docker for local/server runs

## Quick Start (Local)
1) Install dependencies and FFmpeg
```bash
npm ci
# macOS: brew install ffmpeg yt-dlp
# Ubuntu: sudo apt-get update && sudo apt-get install -y ffmpeg yt-dlp
# yt-dlp must be 2025.11.12 or newer (the bot passes --js-runtimes node).
# A distro package can be older: use the release binary, as the Dockerfile does.
```
2) Run
```bash
export TOKEN=your_discord_bot_token
npm start
```
3) In Discord (join a voice channel first):
- `/play query:<title or URL>`

## Quick Start (Docker)
```bash
docker build -t radio-raccoon .
docker run --rm -e TOKEN="your_discord_bot_token" radio-raccoon
```
Or with Compose:
```bash
export TOKEN=your_discord_bot_token
docker compose up --build
```

## Commands
- `/play`, `/pause`, `/resume`, `/skip [track_no]`, `/stop`, `/clear`, `/queue`

## Configuration
- Token: `TOKEN` environment variable
- Native encoder defaults: `src/config/audio.js`
  - `bitrateKbps` (default 192), `sampleRate` (48k), `channels` (2)

## Architecture Overview
- Command router: `events/interactionCreate.js`
- Native path: `src/audio/` (VoiceConnectionManager, AudioPlayerWrapper, AudioEncoder, QueueManager, TrackResolver)
- Initialization: `bot.js`

## Documentation
- `docs/overview.md` — purpose, features, stack, block diagram
- `docs/architecture.md` — component, sequence, and data flow diagrams
- `docs/roadmap.md` — feature status and priorities
- `docs/api.md` — commands & external APIs
- `docs/database.md` — current (none) and proposed ERD
- `docs/deployment.md` — local, Docker, and VPS notes
- `docs/decisions.md` — decision log

## Project Structure
```
commands/            # Slash commands (play, pause, resume, skip, stop, clear, queue)
src/audio/           # Native pipeline components
src/config/audio.js  # Native encoder config
bot.js               # Client bootstrap (native only)
docs/                # Diagrams & documentation
```

## Troubleshooting
- No audio on native path: ensure FFmpeg is installed and accessible
- Bot doesn’t join/play: verify `TOKEN` and Gateway Intents are enabled
- YouTube throttling: avoid excessive search calls; consider caching

## Roadmap (short)
- Native controls (pause/resume/skip/stop, volume)
- Stability/metrics and quality tuning
- Optional migration to fully native when satisfied

## License
See `LICENSE`.
