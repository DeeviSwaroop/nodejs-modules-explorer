// ─────────────────────────────────────────────────────────────
//  Path Module Explorer — File path utilities
// ─────────────────────────────────────────────────────────────
const path = require('path');

/**
 * Demonstrates all major path module methods.
 */
function explorePathModule() {
  const sampleFile = '/Users/demo/projects/app/src/index.js';

  return {
    // ── Parsing paths ──
    basename: path.basename(sampleFile),                // 'index.js'
    basenameNoExt: path.basename(sampleFile, '.js'),    // 'index'
    dirname: path.dirname(sampleFile),                  // '/Users/demo/projects/app/src'
    extname: path.extname(sampleFile),                  // '.js'

    // ── path.parse() — breaks path into components ──
    parsed: path.parse(sampleFile),
    // { root: '/', dir: '...', base: 'index.js', ext: '.js', name: 'index' }

    // ── path.format() — reconstructs path from object ──
    formatted: path.format({
      dir: '/Users/demo/projects',
      name: 'server',
      ext: '.js',
    }),
    // '/Users/demo/projects/server.js'

    // ── Joining paths ──
    joined: path.join('/users', 'demo', 'documents', '..', 'projects', 'app'),
    // '/users/demo/projects/app'  (.. resolved)

    // ── Resolving absolute paths ──
    resolved: path.resolve('src', 'modules', 'index.js'),
    // Resolves from current working directory

    // ── Relative path between two locations ──
    relative: path.relative(
      '/Users/demo/projects/app/src',
      '/Users/demo/projects/app/public/images'
    ),
    // '../../public/images'

    // ── Normalize messy paths ──
    normalized: path.normalize('/users//demo/../demo/./projects///app'),
    // '/users/demo/projects/app'

    // ── Check if path is absolute ──
    isAbsolute1: path.isAbsolute('/Users/demo'),   // true
    isAbsolute2: path.isAbsolute('./src/app'),     // false

    // ── Platform-specific ──
    separator: path.sep,         // '/' on Unix, '\\' on Windows
    delimiter: path.delimiter,   // ':' on Unix, ';' on Windows
  };
}

// ── Run standalone ──
if (require.main === module) {
  console.log('\n═══ PATH MODULE DEMO ═══\n');
  const results = explorePathModule();
  Object.entries(results).forEach(([key, val]) => {
    const value = typeof val === 'object' ? JSON.stringify(val, null, 2) : val;
    console.log(`  ${key}: ${value}`);
  });
  console.log();
}

module.exports = { explorePathModule };
