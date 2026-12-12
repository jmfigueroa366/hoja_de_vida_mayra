const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)/);
if (!match) { console.error('No base64 found'); process.exit(1); }
const base64 = match[1];
const buf = Buffer.from(base64, 'base64');
fs.writeFileSync('foto.jpg', buf);
console.log('Wrote foto.jpg, size:', buf.length, 'bytes');