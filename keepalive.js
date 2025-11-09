// keepalive.js
const mc = require('minecraft-protocol');

const options = {
  host: 'bullmastiff.aternos.host', // e.g. "play.example.com"
  port: 33085,                // default Minecraft port
  username: 'KeepAliveBot',   // can be any name (for offline-mode servers)
  version: false              // auto-detects server version
};

console.log(`Connecting to ${options.host}:${options.port}...`);

const client = mc.createClient(options);

client.on('connect', () => {
  console.log('✅ Connected to server!');
});

client.on('disconnect', (packet) => {
  console.log('❌ Disconnected:', packet.reason);
  // try reconnecting automatically
  setTimeout(() => {
    console.log('🔄 Reconnecting...');
    start();
  }, 10000);
});

client.on('error', (err) => {
  console.error('⚠️ Error:', err.message);
});

function start() {
  const newClient = mc.createClient(options);
  newClient.on('connect', () => console.log('✅ Reconnected!'));
  newClient.on('end', () => {
    console.log('🔁 Connection ended, retrying in 10s...');
    setTimeout(start, 10000);
  });
  newClient.on('error', (err) => console.error('⚠️', err.message));
}
