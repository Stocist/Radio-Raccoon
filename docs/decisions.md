# Decision Log

- 2025-08-09 — Keep Lavalink path while introducing native encoder for side-by-side testing.
- 2025-08-09 — Node 20 runtime to align with discord.js v14 and voice libs.
- 2025-08-09 — Use FFmpeg + prism-media for flexible encoding pipeline.
- 2025-08-09 — Host recommendation: small VPS (DigitalOcean $5) for predictable cost.
- 2025-08-09 — Add Docker workflow for local and server testing with FFmpeg.
- 2026-12-10 — Node 26 LTS runtime (Node 20 is end of life, @discordjs/voice 0.19 needs Node 22.12+). Voice encryption uses Node's built-in AES-256-GCM first. libsodium-wrappers, @stablelib/xchacha20poly1305 and @noble/ciphers stay installed as XChaCha20 fallbacks. @discordjs/opus is on 0.11.0, the first release with prebuilt copies for Node 26.
