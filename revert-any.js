const fs = require('fs');
const path = require('path');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes('node_modules') && !file.includes('.next') && !file.includes('.git')) {
        results = results.concat(walk(file));
      }
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) results.push(file);
    }
  });
  return results;
}

walk('.').forEach(f => {
  let c = fs.readFileSync(f, 'utf8');
  // Remove " as any" casts added to insert/update calls
  let newC = c
    .replace(/\} as any\)\.select\(\)/g, '}).select()')
    .replace(/\} as any\)\.eq\(/g, '}).eq(')
    .replace(/\}\) as any\)/g, '}))')
    .replace(/\} as any\)\n/g, '})\n');

  if (c !== newC) {
    fs.writeFileSync(f, newC);
    console.log("Reverted as any in " + f);
  }
});
console.log("Done!");
