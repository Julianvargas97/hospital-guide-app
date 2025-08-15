const { exec } = require('child_process');
const os = require('os');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      // IPv4, que no sea interna (127.0.0.1)
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}

(async () => {
  const ip = getLocalIp();

  console.log(`\n🔗 Tu IP local es: http://${ip}:3000\n`);

  const command = process.platform === 'win32'
    ? `set HOST=0.0.0.0&& react-scripts start`
    : `HOST=0.0.0.0 react-scripts start`;

  exec(command, { stdio: 'inherit' });
})();
