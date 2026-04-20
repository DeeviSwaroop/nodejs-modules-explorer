// ─────────────────────────────────────────────────────────────
//  Custom HTTP Server — Node.js Core Modules Explorer
//  Demonstrates: http, os, path, events modules
// ─────────────────────────────────────────────────────────────
const http = require('http');
const path = require('path');
const { getSystemInfo } = require('./modules/osDemo');
const { explorePathModule } = require('./modules/pathDemo');
const { Logger, OrderSystem } = require('./modules/eventsDemo');

const PORT = 3500;

// ── Set up event-driven logger ──
const logger = new Logger();
logger.on('message', (data) => {
  // Could write to file, send to monitoring service, etc.
});

// ── Set up order system ──
const shop = new OrderSystem();
const orderLog = [];
shop.on('order:placed', (order) => orderLog.push({ event: 'placed', ...order }));
shop.on('order:shipped', (order) => orderLog.push({ event: 'shipped', ...order }));

// ── Route handlers ──
const routes = {
  '/': () => ({
    message: '🚀 Node.js Core Modules Explorer',
    endpoints: {
      '/':            'This help page',
      '/os':          'OS module — system information',
      '/path':        'Path module — path utilities',
      '/events':      'Events module — place an order (event-driven)',
      '/events/log':  'Events module — view order event log',
    },
  }),

  '/os': () => {
    logger.log('OS info requested');
    return { module: 'os', data: getSystemInfo() };
  },

  '/path': () => {
    logger.log('Path info requested');
    return { module: 'path', data: explorePathModule() };
  },

  '/events': () => {
    const items = ['Node.js Book', 'React Guide', 'MongoDB Manual', 'TypeScript Handbook'];
    const item = items[Math.floor(Math.random() * items.length)];
    const qty = Math.ceil(Math.random() * 3);
    const price = +(Math.random() * 40 + 10).toFixed(2);

    const order = shop.placeOrder(item, qty, price);
    shop.processOrder(order.id);

    logger.log(`Order placed: ${order.id}`);
    return { module: 'events', message: 'Order placed via EventEmitter!', order };
  },

  '/events/log': () => {
    return { module: 'events', totalEvents: orderLog.length, log: orderLog };
  },
};

// ── Create HTTP Server ──
const server = http.createServer((req, res) => {
  const url = req.url.split('?')[0]; // strip query string
  const handler = routes[url];

  res.setHeader('Content-Type', 'application/json');

  if (handler) {
    res.writeHead(200);
    res.end(JSON.stringify(handler(), null, 2));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not Found', availableRoutes: Object.keys(routes) }));
  }
});

// ── Start server ──
server.listen(PORT, () => {
  console.log(`\n✅ Server running at http://localhost:${PORT}`);
  console.log(`\nRoutes:`);
  Object.keys(routes).forEach((r) => console.log(`  → http://localhost:${PORT}${r}`));
  console.log();
});
