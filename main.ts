const fs = require('fs');
const path = require('path');
const dir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'entry.txt'), "I installed one tiny package to left-pad a string, and now my node_modules has its own zip code, mayor, and housing crisis." + '\n', 'utf8');
