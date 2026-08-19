const assert = require('assert');
const fs = require('fs');

const css = fs.readFileSync('css/components/lancinet.css', 'utf8');
assert(css.includes('.ime-ai-toggle{position:relative;width:76px;height:64px'), 'Dimension bureau du logo Lancinet incorrecte.');
assert(css.includes('.ime-ai-toggle{width:70px;height:60px}'), 'Dimension mobile du logo Lancinet incorrecte.');
assert(css.includes('.lancinet-robot-head-img{width:100%;height:100%;object-fit:cover'), 'Le logo Lancinet doit conserver ses proportions dans son conteneur.');
console.log('Lancinet V566 : logo rendu clairement visible sur ordinateur et mobile.');
