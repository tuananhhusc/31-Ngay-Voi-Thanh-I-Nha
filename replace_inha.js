const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.resolve(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            if (!file.includes('node_modules') && !file.includes('.git') && !file.includes('.next')) {
                results = results.concat(walk(file));
            }
        } else {
            if (file.match(/\.(ts|tsx|md|txt)$/)) {
                results.push(file);
            }
        }
    });
    return results;
}

const files = walk(__dirname);
let changedFiles = 0;
let totalReplaced = 0;

console.log('Total files found: ' + files.length);

files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    let originalContent = content;

    // Match "I-nhã" in either composed (U+00E3) or decomposed (a + U+0303) form
    let regex = /I-nh(?:ã|ã|a\u0303)/g;

    if (regex.test(content)) {
        content = content.replace(regex, 'I-Nhã');
        if (content !== originalContent) {
            fs.writeFileSync(f, content, 'utf8');
            console.log('Updated: ' + f);
            changedFiles++;
            totalReplaced += (originalContent.match(regex) || []).length;
        }
    }
});

console.log('Total files updated: ' + changedFiles);
console.log('Total occurrences replaced: ' + totalReplaced);
