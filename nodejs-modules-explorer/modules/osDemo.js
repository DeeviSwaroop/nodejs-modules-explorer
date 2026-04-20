// ─────────────────────────────────────────────────────────────
//  OS Module Explorer — System information utilities
// ─────────────────────────────────────────────────────────────
const os = require('os');

/**
 * Returns a snapshot of system information using the OS module.
 */
function getSystemInfo() {
  return {
    // ── Platform & Architecture ──
    platform: os.platform(),         // 'darwin', 'linux', 'win32'
    type: os.type(),                 // 'Darwin', 'Linux', 'Windows_NT'
    release: os.release(),           // OS version string
    arch: os.arch(),                 // 'x64', 'arm64'

    // ── User & Host ──
    hostname: os.hostname(),
    homeDir: os.homedir(),
    tmpDir: os.tmpdir(),
    username: os.userInfo().username,

    // ── CPU Info ──
    cpuModel: os.cpus()[0]?.model,
    cpuCores: os.cpus().length,
    cpuSpeed: `${os.cpus()[0]?.speed} MHz`,

    // ── Memory ──
    totalMemory: `${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
    freeMemory: `${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`,
    usedMemory: `${((os.totalmem() - os.freemem()) / 1024 / 1024 / 1024).toFixed(2)} GB`,

    // ── Uptime ──
    uptimeHours: `${(os.uptime() / 3600).toFixed(2)} hours`,

    // ── Network Interfaces ──
    networkInterfaces: Object.entries(os.networkInterfaces())
      .map(([name, interfaces]) => ({
        name,
        addresses: interfaces
          .filter((i) => i.family === 'IPv4')
          .map((i) => i.address),
      }))
      .filter((n) => n.addresses.length > 0),

    // ── End-of-Line & Load Average ──
    eol: JSON.stringify(os.EOL),     // '\n' or '\r\n'
    loadAvg: os.loadavg().map((l) => l.toFixed(2)),  // [1min, 5min, 15min]
  };
}

// ── Run standalone ──
if (require.main === module) {
  console.log('\n═══ OS MODULE DEMO ═══\n');
  const info = getSystemInfo();
  Object.entries(info).forEach(([key, val]) => {
    const value = typeof val === 'object' ? JSON.stringify(val, null, 2) : val;
    console.log(`  ${key}: ${value}`);
  });
  console.log();
}

module.exports = { getSystemInfo };
