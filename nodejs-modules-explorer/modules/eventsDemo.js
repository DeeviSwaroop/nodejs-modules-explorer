// ─────────────────────────────────────────────────────────────
//  Events Module Explorer — EventEmitter patterns
// ─────────────────────────────────────────────────────────────
const EventEmitter = require('events');

// ═══════════════════════════════════════════════════════════
//  1. Basic EventEmitter Usage
// ═══════════════════════════════════════════════════════════

class Logger extends EventEmitter {
  log(message) {
    console.log(`  [LOG] ${message}`);
    this.emit('message', { level: 'info', message, timestamp: new Date().toISOString() });
  }

  error(message) {
    console.error(`  [ERROR] ${message}`);
    this.emit('message', { level: 'error', message, timestamp: new Date().toISOString() });
    this.emit('error-logged', message);
  }
}

// ═══════════════════════════════════════════════════════════
//  2. Order Processing System (real-world example)
// ═══════════════════════════════════════════════════════════

class OrderSystem extends EventEmitter {
  constructor() {
    super();
    this.orders = [];
  }

  placeOrder(item, quantity, price) {
    const order = {
      id: `ORD-${Date.now()}`,
      item,
      quantity,
      price,
      total: quantity * price,
      status: 'placed',
      createdAt: new Date().toISOString(),
    };
    this.orders.push(order);

    // Emit events at different stages
    this.emit('order:placed', order);
    return order;
  }

  processOrder(orderId) {
    const order = this.orders.find((o) => o.id === orderId);
    if (!order) {
      this.emit('order:error', { orderId, message: 'Order not found' });
      return;
    }
    order.status = 'processing';
    this.emit('order:processing', order);

    // Simulate async processing
    setTimeout(() => {
      order.status = 'shipped';
      this.emit('order:shipped', order);
    }, 100);
  }
}

// ═══════════════════════════════════════════════════════════
//  3. Custom Timer using EventEmitter
// ═══════════════════════════════════════════════════════════

class CountdownTimer extends EventEmitter {
  constructor(seconds) {
    super();
    this.seconds = seconds;
    this.remaining = seconds;
  }

  start() {
    this.emit('start', this.seconds);
    const interval = setInterval(() => {
      this.remaining--;
      this.emit('tick', this.remaining);

      if (this.remaining <= 0) {
        clearInterval(interval);
        this.emit('done');
      }
    }, 1000);
  }
}

// ═══════════════════════════════════════════════════════════
//  Run standalone demo
// ═══════════════════════════════════════════════════════════

function runEventsDemo() {
  console.log('\n═══ EVENTS MODULE DEMO ═══\n');

  // ── Demo 1: Basic Logger ──
  console.log('── 1. Logger with EventEmitter ──');
  const logger = new Logger();

  // Attach listeners
  logger.on('message', (data) => {
    console.log(`     Listener received: [${data.level}] ${data.message}`);
  });

  // 'once' listener — fires only one time
  logger.once('error-logged', (msg) => {
    console.log(`     ⚠️  First error alert: ${msg}`);
  });

  logger.log('Server started');
  logger.log('Request received');
  logger.error('Database connection failed');
  logger.error('Second error (once listener won\'t fire again)');

  // ── Demo 2: Order System ──
  console.log('\n── 2. Order Processing System ──');
  const shop = new OrderSystem();

  shop.on('order:placed', (order) =>
    console.log(`     ✅ Order ${order.id} placed: ${order.quantity}x ${order.item} = $${order.total}`)
  );
  shop.on('order:processing', (order) =>
    console.log(`     🔄 Order ${order.id} is being processed`)
  );
  shop.on('order:shipped', (order) =>
    console.log(`     📦 Order ${order.id} shipped!`)
  );
  shop.on('order:error', (err) =>
    console.log(`     ❌ Error: ${err.message}`)
  );

  const order = shop.placeOrder('Node.js Textbook', 2, 29.99);
  shop.processOrder(order.id);
  shop.processOrder('INVALID-ID');

  // ── Demo 3: EventEmitter features ──
  console.log('\n── 3. EventEmitter Features ──');
  const emitter = new EventEmitter();

  console.log(`     Max listeners (default): ${emitter.getMaxListeners()}`);
  emitter.setMaxListeners(20);
  console.log(`     Max listeners (updated): ${emitter.getMaxListeners()}`);

  emitter.on('test', () => {});
  emitter.on('test', () => {});
  emitter.on('ping', () => {});
  console.log(`     Event names: ${emitter.eventNames()}`);
  console.log(`     Listener count for 'test': ${emitter.listenerCount('test')}`);

  // ── Demo 4: Countdown Timer ──
  console.log('\n── 4. Countdown Timer (3 seconds) ──');
  const timer = new CountdownTimer(3);
  timer.on('start', (sec) => console.log(`     Timer started: ${sec}s`));
  timer.on('tick', (remaining) => console.log(`     ⏱  ${remaining}s remaining`));
  timer.on('done', () => console.log('     🎉 Timer complete!\n'));
  timer.start();
}

if (require.main === module) {
  runEventsDemo();
}

module.exports = { Logger, OrderSystem, CountdownTimer };
