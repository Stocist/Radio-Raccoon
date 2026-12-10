const { Client, GatewayIntentBits } = require("discord.js");
const config = require("./config.js");
const fs = require("fs");
const path = require('path');
const { printWatermark } = require('./util/pw');
const { initializeAudio } = require('./src/audio');
const nativeAudioConfig = require('./src/config/audio');

// Fix for @discordjs/voice encryption mode error
// Ensure libsodium is loaded before @discordjs/voice is used
const initSodium = async () => {
  try {
    const sodium = require('libsodium-wrappers');
    await sodium.ready;
    console.log('[Init] libsodium ready for voice encryption');
  } catch (e) {
    console.error('[Init] Failed to load libsodium-wrappers:', e.message);
    console.error('[Init] Voice connections may fail. Run: npm install libsodium-wrappers');
  }
};

// Initialize sodium before anything else
initSodium();

// Optional: increase default listener limit if explicitly requested (diagnostics only)
if (process.env.INCREASE_LISTENER_LIMIT === '1') {
  try {
    const events = require('events');
    events.defaultMaxListeners = Math.max(50, events.defaultMaxListeners || 10);
    // eslint-disable-next-line no-console
    console.log(`[Diag] Raised defaultMaxListeners to ${events.defaultMaxListeners}`);
  } catch {}
}

// Diagnostics: log when listener warnings occur to identify offenders
process.on('warning', (w) => {
  if (w?.name === 'MaxListenersExceededWarning') {
    // eslint-disable-next-line no-console
    console.warn('[Diag] MaxListenersExceededWarning:', w.message);
    // eslint-disable-next-line no-console
    if (w?.stack) console.warn(w.stack.split('\n').slice(0, 6).join('\n'));
  }
});

const client = new Client({
    intents: Object.keys(GatewayIntentBits).map((a) => {
        return GatewayIntentBits[a];
    }),
});

client.config = config;
initializeAudio(client, nativeAudioConfig);

client.config = config;

fs.readdir("./events", (_err, files) => {
  files.forEach((file) => {
    if (!file.endsWith(".js")) return;
    const event = require(`./events/${file}`);
    let eventName = file.split(".")[0]; 
    // The ready handler runs once. Its file is named for the event, and the old
    // 'ready' file name is still mapped (Discord.js v14.15+ renamed the event).
    if (eventName === 'ready') eventName = 'clientReady';
    if (eventName === 'clientReady') {
      client.once(eventName, event.bind(null, client));
    } else {
      client.on(eventName, event.bind(null, client));
    }
  });
});

client.commands = [];
fs.readdir(config.commandsDir, (err, files) => {
  if (err) throw err;
  files.forEach(async (f) => {
    try {
      if (f.endsWith(".js")) {
        let props = require(`${config.commandsDir}/${f}`);
        client.commands.push({
          name: props.name,
          description: props.description,
          options: props.options,
        });
      }
    } catch (err) {
      console.log(err);
    }
  });
});



client.login(config.TOKEN || process.env.TOKEN).catch((e) => {
    console.log('TOKEN ERROR❌  - Turn On Intents or Reset New Token');
});

const express = require("express");
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    const imagePath = path.join(__dirname, 'index.html');
    res.sendFile(imagePath);
});
app.listen(port, (err) => {
    // Express 5 passes listen errors (for example the port being in use) to this callback
    if (err) {
        console.error(`Status page not started on port ${port}: ${err.message}`);
        return;
    }
    console.log(`🔗 Listening to: http://localhost:${port}`);
});

printWatermark();