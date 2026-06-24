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
  let newC = c.replace(/@\/components\/ui\/Card/g, '@/components/ui/card').replace(/@\/components\/ui\/Button/g, '@/components/ui/button');
  if (c !== newC) {
    fs.writeFileSync(f, newC);
    console.log("Fixed " + f);
  }
});
