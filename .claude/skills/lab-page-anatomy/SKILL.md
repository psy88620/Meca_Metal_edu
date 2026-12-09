---
name: lab-page-anatomy
description: "기계·금속 교수학습자료 사이트(Meca_Metal_edu)의 실험 페이지를 만들거나 고칠 때 따르는 구조·디자인·등록 규칙과 스크립트. 새 실험 페이지 추가, 기존 페이지 수정·디자인 통일, 목록(MM_CATALOG)·레일 개수·이전/다음 링크 정리, 사이트 규칙 검사(check_site.js)에 사용한다. 교과 내용의 정확성 검토는 lesson-content-review 스킬을 쓴다."
---

# 실험 페이지 구조와 등록 규칙

사이트는 정적 HTML 63쪽 + `index.html`(목록)이다. 빌드 도구가 없으므로 **페이지마다 공통 틀이 복사돼 들어 있고**, 새 페이지를 넣으면 여러 파일을 함께 맞춰야 한다. 아래 순서를 지키지 않으면 레일 개수·이전/다음 링크가 어긋난다.

## 페이지 구성 (위에서 아래로)
1. `mm-chrome` 머리줄 → `mm-rail`(분야 목록과 개수, 현재 분야 `aria-current`) → `mm-breadcrumb`(학습 자료 / 분야 / 페이지 이름) → `mm-menu`
2. `<title>`, 공통 `<style>`(`:root{`로 시작), `<style id="mm-design-system">`
3. **본문** — 이 부분만 페이지마다 다름. 보통 `kicker`(분야 · 주제) → `h1` → `lede`(한두 문장) → 실험 카드들 → `details.quiz`(생각해 볼 문제)
4. `mm-footer`: `mm-pager`(이전 자료 / 전체 자료 목록 / 다음 자료) → `mm-revised-layout` 스타일 → 공통 테마 연결 3개 → `</body>`

공통 테마 연결(모든 실험 페이지 끝, 빠지면 옛 디자인으로 보임):
`<link rel="stylesheet" href="fonts/fonts.css"><link rel="stylesheet" href="assets/lab.css"><script src="assets/lab.js" defer></script>`

예외: `기어 물림과 기어비.html`, `절삭 이론과 공구 수명.html`은 mm 틀이 없고 `lab.js`가 위쪽 막대를 끼워 넣는다. 새 페이지의 틀로 쓰지 않는다.

## 디자인 규칙 (assets/lab.css가 변수를 덮어씀)
- 색: 철판흰 `#f2f3f1` 바탕, 흑연 `#1b2430` 글자, 회색 `#5b6571`, 선 `#d3d8dd`, 남색 `#1f3f6e`, 안전노랑 `#f2b705`(강조는 한 군데만). 새 색을 만들지 말고 CSS 변수(`var(--mm-ink)` 등)를 쓴다.
- 글꼴: IBM Plex Sans KR / IBM Plex Mono(수식·수치). `fonts/`에 내장돼 있어 오프라인에서도 보인다.
- 움직임은 학생의 조작에 반응할 때만(슬라이더, 버튼). 저절로 반복되는 장식 애니메이션은 넣지 않는다. `prefers-reduced-motion`을 지킨다.
- 캔버스·SVG 그림은 화면 폭에 맞춰 다시 그린다(모바일 390px에서 넘치지 않게).
- AI로 만든 사진·그림을 쓰면 바로 아래에 `AI 생성 이미지` 표기를 단다(작은 회색 글씨).
- 만든 사람 이름·소개는 어디에도 넣지 않는다(사용자 결정, 2026-12-08).

## 새 페이지 추가 순서
사이트 폴더(`C:\claude-code-mastery\Meca_Metal_edu`)에서 실행한다. `S=.claude/skills/lab-page-anatomy/scripts`

1. 본문 HTML을 `_workspace/`에 쓴다(틀 없이 본문만). 같은 분야 기존 페이지의 본문 구조와 클래스를 따른다.
2. 조립: `node $S/new_page.js --from "같은 분야 페이지.html" --body _workspace/본문.html --title "제목" --prev "이전.html" --next "다음.html"`
   - 같은 분야 페이지를 틀로 써야 레일의 현재 분야와 빵부스러기 분야가 맞는다.
3. 목록 등록: `index.html`의 `MM_CATALOG`에서 해당 분야 `pages` 배열의 원하는 위치에 항목 추가 — `id`(영문 짧게), `title`, `description`(한 줄, 무엇을 해 보는지), `formula`(대표 식), `tag`(현장 장면, 카드에 "현장 {tag}"로 보임), `file`, `preview`.
   - 미리보기: 페이지 첫 화면을 1280×720으로 캡처 → `py $S/make_preview.py 캡처.png`의 출력을 `preview`에 넣는다.
   - 목록의 순서가 곧 이전/다음 순서다.
4. 이웃 두 페이지의 바닥글 링크를 고친다: 앞 페이지의 "다음 자료" → 새 페이지, 뒤 페이지의 "이전 자료" → 새 페이지.
5. `node $S/sync_rails.js` — 모든 페이지의 레일 개수를 목록에 맞춘다(여러 번 돌려도 안전).
6. `node $S/check_site.js` — "문제 없음"이 나올 때까지 고친다.

## 기존 페이지 수정
- 본문만 고친다. 머리줄·레일·바닥글을 손으로 고쳐야 한다면 모든 페이지에 같은 변경이 필요한 것이므로, 한 페이지만 고치지 말고 스크립트로 전체에 적용한다(사용자에게 먼저 알린다).
- 고친 뒤 `check_site.js`를 돌린다.

## 하지 않는 것
- 배포(commit·push·D 복사)는 오케스트레이터가 사용자 확인 뒤에 한다.
- `index.html`의 첫 화면·카드 디자인은 바꾸지 않는다(목록 항목 추가만).
