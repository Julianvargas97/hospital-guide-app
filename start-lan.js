const { spawn } = require('child_process');
const os = require('os');

function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const net of interfaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return '127.0.0.1';
}

const ip = getLocalIp();
console.log(`\n🔗 Tu app estará disponible en: http://${ip}:3000\n`);

const isWin = process.platform === 'win32';
const env = { ...process.env, HOST: ip, PORT: '3000' };

const child = spawn('react-scripts', ['start'], { env, stdio: 'inherit', shell: true });

child.on('close', code => {
  console.log(`react-scripts terminó con código ${code}`);
});