/**
 * CineVault — Local Video Server
 * ================================
 * Place this file in your MAIN folder (same level as index.html)
 * Run: node server.js
 * Then open: http://localhost:3000
 *
 * Supported video formats: mp4, mkv, webm, avi, mov, m4v, ogv, flv, wmv
 */

const http = require('http');
const fs   = require('fs');
const path = require('path');
const url  = require('url');

const PORT       = 3000;
const ROOT       = __dirname;   // folder where server.js lives
const VIDEO_EXTS = new Set(['.mp4','.mkv','.webm','.avi','.mov','.m4v','.ogv','.flv','.wmv']);

// Folder icons assigned by name keywords (fallback: 📁)
const ICON_MAP = [
  [/nature|wildlife|animal|forest|ocean|jungle|bird/i, '🌿'],
  [/science|tech|space|physics|chem|bio|lab/i,         '🔬'],
  [/doc|documentary|history|histor/i,                  '🎥'],
  [/music|audio|song|concert|band|album/i,             '🎵'],
  [/travel|tour|trip|place|country|city|adventure/i,   '✈️'],
  [/sport|game|match|race|football|soccer|nba|cricket/i,'⚽'],
  [/movie|film|cinema|show|series|episode/i,           '🎬'],
  [/cook|food|recipe|kitchen|chef/i,                   '🍳'],
  [/art|design|paint|draw|creative/i,                  '🎨'],
  [/edu|learn|course|class|tutor|lecture/i,            '📚'],
  [/fitness|gym|workout|yoga|exercise/i,               '💪'],
  [/funny|comedy|meme|humor|laugh/i,                   '😂'],
];

function folderIcon(name) {
  for (const [re, icon] of ICON_MAP) if (re.test(name)) return icon;
  return '📁';
}

// ── MIME TYPES ──────────────────────────────────────────────
const MIME = {
  '.mp4':  'video/mp4',
  '.mkv':  'video/x-matroska',
  '.webm': 'video/webm',
  '.avi':  'video/x-msvideo',
  '.mov':  'video/quicktime',
  '.m4v':  'video/mp4',
  '.ogv':  'video/ogg',
  '.flv':  'video/x-flv',
  '.wmv':  'video/x-ms-wmv',
  '.html': 'text/html; charset=utf-8',
  '.css':  'text/css',
  '.js':   'application/javascript',
  '.json': 'application/json',
  '.ico':  'image/x-icon',
};

// ── SCAN LIBRARY ────────────────────────────────────────────
function scanLibrary() {
  const library = [];
  let entries;
  try { entries = fs.readdirSync(ROOT, { withFileTypes: true }); }
  catch { return library; }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    // Skip hidden folders and node_modules
    if (name.startsWith('.') || name === 'node_modules') continue;

    const folderPath = path.join(ROOT, name);
    let files;
    try { files = fs.readdirSync(folderPath, { withFileTypes: true }); }
    catch { continue; }

    const videos = [];
    for (const f of files) {
      if (!f.isFile()) continue;
      const ext = path.extname(f.name).toLowerCase();
      if (!VIDEO_EXTS.has(ext)) continue;
      const nameNoExt = path.basename(f.name, ext)
        .replace(/[_\-\.]+/g, ' ')
        .replace(/\b\w/g, c => c.toUpperCase())
        .trim();
      videos.push({ name: nameNoExt, file: f.name });
    }

    if (videos.length === 0) continue;

    // Sort videos naturally
    videos.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));

    library.push({
      name:   name.replace(/[_\-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
      icon:   folderIcon(name),
      path:   name,
      videos,
    });
  }

  // Sort folders alphabetically
  library.sort((a, b) => a.name.localeCompare(b.name));
  return library;
}

// ── RANGE-BASED FILE STREAMING (for video seek support) ─────
function streamFile(filePath, req, res) {
  const stat = fs.statSync(filePath);
  const total = stat.size;
  const ext   = path.extname(filePath).toLowerCase();
  const mime  = MIME[ext] || 'application/octet-stream';
  const range = req.headers.range;

  if (range) {
    const [startStr, endStr] = range.replace(/bytes=/, '').split('-');
    const start = parseInt(startStr, 10);
    const end   = endStr ? parseInt(endStr, 10) : Math.min(start + 10 * 1024 * 1024, total - 1);
    const chunkSize = end - start + 1;

    res.writeHead(206, {
      'Content-Range':  `bytes ${start}-${end}/${total}`,
      'Accept-Ranges':  'bytes',
      'Content-Length': chunkSize,
      'Content-Type':   mime,
    });
    fs.createReadStream(filePath, { start, end }).pipe(res);
  } else {
    res.writeHead(200, {
      'Content-Length': total,
      'Content-Type':   mime,
      'Accept-Ranges':  'bytes',
    });
    fs.createReadStream(filePath).pipe(res);
  }
}

// ── SERVER ──────────────────────────────────────────────────
const server = http.createServer((req, res) => {
  const parsed   = url.parse(req.url, true);
  const pathname = decodeURIComponent(parsed.pathname);

  // CORS headers (localhost only)
  res.setHeader('Access-Control-Allow-Origin', '*');

  // ── API: GET /api/library ──
  if (pathname === '/api/library') {
    const library = scanLibrary();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(library));
    return;
  }

  // ── Static files: index.html, etc. ──
  if (pathname === '/' || pathname === '/index.html') {
    const htmlPath = path.join(ROOT, 'index.html');
    if (!fs.existsSync(htmlPath)) {
      res.writeHead(404); res.end('index.html not found in ' + ROOT); return;
    }
    streamFile(htmlPath, req, res);
    return;
  }

  // ── Video / any other static file ──
  const filePath = path.join(ROOT, pathname);
  // Security: prevent path traversal
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403); res.end('Forbidden'); return;
  }

  if (!fs.existsSync(filePath)) {
    res.writeHead(404); res.end('Not found: ' + pathname); return;
  }

  try {
    streamFile(filePath, req, res);
  } catch (e) {
    res.writeHead(500); res.end('Server error: ' + e.message);
  }
});

server.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║        CineVault Server Ready        ║');
  console.log('╠══════════════════════════════════════╣');
  console.log(`║  Open: http://localhost:${PORT}          ║`);
  console.log(`║  Root: ${ROOT.slice(0,30).padEnd(30)}  ║`);
  console.log('╚══════════════════════════════════════╝\n');

  const lib = scanLibrary();
  if (lib.length === 0) {
    console.log('⚠️  No video folders found yet.');
    console.log('   Create subfolders with videos next to server.js.\n');
  } else {
    console.log(`📂 Found ${lib.length} folder(s):`);
    lib.forEach(f => console.log(`   ${f.icon} ${f.name} — ${f.videos.length} video(s)`));
    console.log('');
  }
});

server.on('error', e => {
  if (e.code === 'EADDRINUSE') {
    console.error(`\n❌ Port ${PORT} is already in use.`);
    console.error(`   Try: node server.js  (after closing other server)\n`);
  } else {
    console.error('\n❌ Server error:', e.message);
  }
  process.exit(1);
});
