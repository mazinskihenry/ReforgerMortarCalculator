const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'script.js');
let content = fs.readFileSync(filePath, 'utf8');

// Pattern to match corrupted UTF-8 mojibake (Thai/degree symbols)
const corruptedPattern = /ÃƒÆ'Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ'Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢[^'")\]]*/g;
content = content.replace(corruptedPattern, '');

// Simpler pattern - match the common start of corruption
const simplePattern = /ÃƒÆ'[^'")\]]*?(?=['")\]]|$)/g;
content = content.replace(simplePattern, '');

fs.writeFileSync(filePath, content, 'utf8');
console.log('UTF-8 fix complete');
