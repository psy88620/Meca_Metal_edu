// node .claude/skills/lab-page-anatomy/scripts/check_site.js [사이트 폴더]
// 사이트 전체 규칙 검사(읽기 전용): 목록↔파일, 레일 개수, 이전/다음 링크, 공통 테마 연결, 만든 사람 이름
// 문제가 있으면 목록을 출력하고 종료 코드 1
const fs = require('fs'), path = require('path');
const dir = path.resolve(process.argv[2] || '.');
const read = f => fs.readFileSync(path.join(dir, f), 'utf8');
const problems = [], notes = [];

const idx = read('index.html');
const m = idx.match(/MM_CATALOG=(\[[\s\S]*?\]);/);
if (!m) { console.log('index.html에서 MM_CATALOG를 찾지 못함'); process.exit(1); }
const cat = JSON.parse(m[1]);
const count = { all: 0 }, inCat = new Set();
for (const t of cat) {
  count[t.id] = t.pages.length; count.all += t.pages.length;
  for (const p of t.pages) {
    inCat.add(p.file);
    if (!fs.existsSync(path.join(dir, p.file))) problems.push(`목록에 있지만 파일 없음: ${p.file}`);
    for (const k of ['title', 'description', 'formula', 'tag', 'file', 'preview'])
      if (!p[k]) problems.push(`목록 항목 ${p.file || p.title}: ${k} 비어 있음`);
  }
}

const THEME = 'assets/lab.css';
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.html') && f !== 'index.html')) {
  const s = read(f);
  if (!inCat.has(f)) notes.push(`목록에 없는 파일(의도한 것인지 확인): ${f}`);
  if (!s.includes(THEME)) problems.push(`${f}: 공통 테마(fonts.css·lab.css·lab.js) 연결 없음`);
  if (s.includes('박승엽')) problems.push(`${f}: 만든 사람 이름이 남아 있음`);
  // 레일 개수 (mm 머리줄이 있는 페이지만)
  for (const [, topic, n] of s.matchAll(/data-mm-topic="(\w+)"[^>]*>[^<]*<small>(\d+)<\/small>/g))
    if (count[topic] !== undefined && +n !== count[topic]) { problems.push(`${f}: 레일 ${topic} 개수 ${n} ≠ 목록 ${count[topic]}`); break; }
  // 이전/다음 링크
  const pager = s.match(/<div class="mm-pager">([\s\S]*?)<\/div>/);
  if (pager) for (const [, href] of pager[1].matchAll(/href="([^"#]+)"/g))
    if (!fs.existsSync(path.join(dir, decodeURIComponent(href)))) problems.push(`${f}: 이전/다음 링크 대상 없음 → ${href}`);
}
if (idx.includes('박승엽')) problems.push('index.html: 만든 사람 이름이 남아 있음');

console.log(`목록 ${count.all}개 자료, 분야 ${cat.length}개`);
notes.forEach(n => console.log('참고: ' + n));
problems.forEach(p => console.log('문제: ' + p));
console.log(problems.length ? `문제 ${problems.length}건` : '문제 없음');
process.exit(problems.length ? 1 : 0);
