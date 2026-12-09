// 모든 페이지의 레일·메뉴 개수(<small>n</small>)를 index.html의 MM_CATALOG에 맞춤 (여러 번 돌려도 같은 결과)
// node sync_rails.js [사이트 폴더]
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || '.');
const cat = JSON.parse(fs.readFileSync(path.join(dir, 'index.html'), 'utf8').match(/MM_CATALOG=(\[[\s\S]*?\]);/)[1]);
const count = { all: 0 };
for (const t of cat) { count[t.id] = t.pages.length; count.all += t.pages.length; }
let changed = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html')) {
  const p = path.join(dir, f), s = fs.readFileSync(p, 'utf8');
  const o = s.replace(/(data-mm-topic="(\w+)"[^>]*>[^<]*<small>)\d+(<\/small>)/g,
    (m, a, topic, b) => count[topic] === undefined ? m : a + count[topic] + b);
  if (o !== s) { fs.writeFileSync(p, o); changed++; }
}
console.log(`레일 개수 맞춤: ${changed}개 페이지 수정 (전체 ${count.all})`);
