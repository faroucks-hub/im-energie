const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname,'..');
const catalogue = fs.readFileSync(path.join(root,'catalogue.js'),'utf8');
const html = fs.readFileSync(path.join(root,'catalogue.html'),'utf8');
const expected = [
  ['dth-series',3],['dth33-series',3],['elite-pre-series',3],
  ['elite-pro-series',3],['elite-series',3],['g-series',2]
];

for(const [family,count] of expected){
  const directory = path.join(root,'content/catalogue/images/produits',family);
  const files = fs.readdirSync(directory).filter(name=>name.endsWith('.webp'));
  assert.strictEqual(files.length,count,`${family}: nombre d’images incorrect`);
  files.forEach(name=>{
    const size = fs.statSync(path.join(directory,name)).size;
    assert(size > 0 && size < 100000,`${family}/${name}: image non optimisée`);
  });
  assert(catalogue.includes(`${family}/`),`${family}: famille non référencée`);
}

assert.strictEqual((catalogue.match(/\.webp\?v=5444/g)||[]).length,20);
assert.strictEqual((catalogue.match(/\.webp\?v=5446/g)||[]).length,3);
assert(html.includes('catalogue.js?v=5446'));
console.log('Product images V544.6 tests passed.');
