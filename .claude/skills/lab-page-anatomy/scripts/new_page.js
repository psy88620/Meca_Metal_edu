// 새 실험 페이지 조립: 같은 분야 페이지의 틀(머리줄·레일·공통 스타일·바닥글)에 본문을 끼움
// node new_page.js --from "같은 분야 페이지.html" --body 본문.html --title "제목" --prev "이전.html" --next "다음.html"
// 결과: "제목.html" (사이트 폴더에서 실행). 본문은 <main> 안 내용이 아니라 틀 사이에 들어갈 HTML 전체.
const fs = require('fs');
const a = {}; process.argv.slice(2).forEach((v, i, arr) => { if (v.startsWith('--')) a[v.slice(2)] = arr[i + 1]; });
for (const k of ['from', 'body', 'title', 'prev', 'next']) if (!a[k]) { console.error(`--${k} 필요`); process.exit(2); }
const out = `${a.title}.html`;
if (fs.existsSync(out)) { console.error(`${out} 이미 있음 — 덮어쓰지 않음`); process.exit(2); }

const k = fs.readFileSync(a.from, 'utf8'), body = fs.readFileSync(a.body, 'utf8');
const t = k.indexOf('<title>');
// 머리: 빵부스러기 마지막 칸(페이지 이름)만 새 제목으로
const head = k.slice(0, t).replace(/(<div class="mm-breadcrumb">[\s\S]*?<span>\/<\/span>)[^<]*(<\/div>)/,
  (_, p1, p2) => p1 + a.title + p2);
if (!head.includes(a.title)) throw new Error('빵부스러기를 찾지 못함 — 틀 페이지가 mm 머리줄을 가진 페이지인지 확인');
const after = k.slice(t);
const common = after.match(/<style>\r?\n:root\{[\s\S]*?<\/style>/)[0];
const ds = after.match(/<style id="mm-design-system">[\s\S]*?<\/style>/)[0];
let foot = after.slice(after.indexOf('<div class="mm-footer"'));
// 바닥글 이전/다음: 첫 번째 링크=이전, 세 번째=다음 (가운데는 전체 목록)
let n = 0;
foot = foot.replace(/(<div class="mm-pager">)([\s\S]*?)(<\/div>)/, (_, o, inner, c) =>
  o + inner.replace(/href="[^"]*"/g, h => { n++; return n === 1 ? `href="${a.prev}"` : n === 3 ? `href="${a.next}"` : h; }) + c);
if (n !== 3) throw new Error(`바닥글 이전/다음 링크가 3개가 아님(${n})`);

fs.writeFileSync(out, head + `<title>${a.title}</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n` + common + '\n' + ds + '\n' + body + '\n' + foot);
console.log(`만듦: ${out} — 다음: 목록(MM_CATALOG) 항목 추가 → sync_rails.js → 이웃 두 페이지의 이전/다음 링크 수정 → check_site.js`);
