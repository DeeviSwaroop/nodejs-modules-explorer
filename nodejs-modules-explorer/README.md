# Node.js Core Modules Explorer

A hands-on HTTP server that demonstrates four essential Node.js core modules: **http**, **os**, **path**, and **events**.

## Getting Started

```bash
# Install (no external dependencies required)
npm start
```

The server starts on **http://localhost:3500**.

For auto-restart on file changes:

```bash
npm run dev
```

## API Endpoints

| Endpoint | Description |
|---|---|
| `GET /` | Help page listing all available routes |
| `GET /os` | System information via the `os` module |
| `GET /path` | Path parsing & utilities via the `path` module |
| `GET /events` | Places a random order using `EventEmitter` |
| `GET /events/log` | View the full order event log |

All responses are JSON.

## Standalone Module Demos

Each module can also be run independently:

```bash
npm run demo:os       # Print system info to console
npm run demo:path     # Print path utility results
npm run demo:events   # Run an event-driven order simulation
```

## Modules Overview

### `os` — System Information
Returns platform, CPU, memory, network interfaces, uptime, and more.

### `path` — Path Utilities
Demonstrates `parse`, `join`, `resolve`, `relative`, `normalize`, `isAbsolute`, and platform-specific separators.

### `events` — EventEmitter Patterns
- **Logger** — custom emitter that emits `message` and `error-logged` events.
- **OrderSystem** — simulates order placement, processing, and shipping with lifecycle events (`order:placed`, `order:processing`, `order:shipped`).

## License

MIT
