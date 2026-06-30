const fs = require('fs');
const buffer = fs.readFileSync('public/profile.png');
// Very naive check: just look for some 00 alpha bytes.
// PNG starts with 89 50 4E 47 0D 0A 1A 0A.
// Actually, sharp is probably installed since next uses it? Let's use node's built in tools or just a simple string search.
