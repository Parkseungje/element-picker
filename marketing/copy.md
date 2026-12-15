# Promo copy / 홍보 문구 (EN + KO, draft v1, 2026-12-15)

Source of every number: `benchmark.md`. Product name is not decided yet, so `[Name]` is a placeholder.
모든 수치의 근거는 `benchmark.md`. 이름이 아직 없어 `[Name]` 으로 둔다.

## Claims we can and cannot make / 쓸 수 있는 주장, 못 쓰는 주장

| Use / 쓴다 | Evidence / 근거 |
|---|---|
| Click an element on a deployed or logged-in page, paste into Claude Code, it finds the file and line / 배포·로그인 화면에서 클릭해 붙여넣으면 파일과 줄을 찾는다 | 21/21 |
| On hard elements (icon-only buttons, server text, desktop/mobile duplicates): 33% fewer searches, 23% faster, nothing left ambiguous / 어려운 요소에서 검색 33% 적고 23% 빠르고 확정 못한 것 0 | Public set, 12 elements |
| You don't have to write a description / 설명을 쓰지 않아도 된다 | Descriptions in the test took ~1,100 characters to write |
| No server, data stays in your clipboard / 서버 없음, 클립보드에만 | Architecture |

| Don't use / 안 쓴다 | Why / 이유 | Unlock / 풀리는 조건 |
|---|---|---|
| "Saves tokens" / "토큰 절약" | Measured about the same (+2%) / 거의 같았다 | Re-run with real, hurried user descriptions |
| "Saves N minutes" / "N분 절약" | Human time not measured / 사람 시간 안 잼 | Time 5 to 10 people |
| "Any framework" / "모든 프레임워크" | One React + Tailwind project / 프로젝트 하나 | Vue, Svelte, CSS Modules runs |

## Marketing / 마케팅

**Tagline / 태그라인**
- A: `Point at the UI. Claude Code finds the code.`
  `화면을 클릭하면, Claude Code가 코드를 찾습니다.`
- B: `Click the bug on your live site. Paste it into Claude Code.`
  `운영 화면에서 고칠 곳을 클릭하고, Claude Code에 붙여넣으세요.`
- C: `Stop describing buttons to your AI.`
  `AI에게 버튼 위치를 말로 설명하지 마세요.`

Recommendation: A for the store and landing page (says what happens), C for social posts (names the pain).
추천: 스토어·랜딩은 A(무슨 일이 일어나는지), SNS 는 C(불편을 짚음).

**Hero subhead / 랜딩 첫 화면 부제**
> Works on production builds and logged-in pages, with no source maps and no dev server. Pick one element or several, copy, and ask: "delete #1, make #2 bigger."
> 운영 빌드와 로그인한 화면에서 씁니다. 소스맵도 개발 서버도 필요 없습니다. 하나든 여러 개든 고르고 복사한 뒤 "1번은 지우고 2번은 키워줘"라고 요청하세요.

**Proof line / 근거 한 줄**
> On a real production app, Claude Code found all 21 picked elements. On the hard ones (icon-only buttons, text from the server, separate desktop and mobile components) it needed a third fewer searches than with a written description.
> 실제 운영 중인 서비스에서 고른 요소 21개를 Claude Code가 모두 찾았습니다. 아이콘 버튼, 서버에서 오는 글자, 데스크톱·모바일이 따로 있는 부품처럼 어려운 요소에서는 말로 설명할 때보다 검색이 3분의 1 적었습니다.

**CTA**: `Add to Chrome` / `Chrome에 추가`

## Developer / 개발자용

**GitHub README first screen / README 첫 화면**
```
# [Name]
Pick elements on any page, deployed or local, and paste them into Claude Code.
It copies the page URL, viewport width, visible text, nearest heading, 4 ancestors
and trimmed HTML, so the agent can grep your repo for the component.

화면에서 요소를 골라 Claude Code에 붙여넣으세요. 페이지 주소, 화면 너비, 보이는 글자,
가까운 제목, 상위 요소 4단계, 줄인 HTML을 복사해 에이전트가 레포에서 컴포넌트를 찾게 합니다.

- Works without source maps or React dev mode / 소스맵·개발 모드 없이 동작
- Multi-select with numbered badges / 여러 개 선택, 번호 배지
- Masks phone numbers, emails, long digit runs and input values / 전화번호·이메일·긴 숫자·입력값 가림
- No server. 4 permissions: activeTab, scripting, storage, clipboardWrite
```

**Copy-format example / 복사 형식 예시** (from the demo app, not a real site / 예제 앱 기준)
```
repo: ~/code/my-shop
url: https://demo.example/checkout   viewport: 1440
## 1
text: Apply coupon
heading: Order summary
ancestors: div.flex.gap-2 > section.rounded-xl > aside > main
html: <button class="text-sm text-blue-600 underline">Apply coupon</button>
```

**Show HN**
- Title: `Show HN: [Name] – click UI elements on prod, paste into Claude Code to find the source`
- First comment (EN only):
  > I kept describing buttons to Claude Code ("the second card, right side") and it kept editing the wrong one. Tools like React Grab need dev-mode info, which my production build doesn't have.
  > [Name] copies what's on the screen (URL, text, classes, ancestors, HTML) and lets the agent grep the repo. On one real React + Tailwind app it found 21 of 21 elements. Against a careful written description, token use was the same, but on icon-only buttons and desktop/mobile duplicates it needed a third fewer searches and never left two candidates.
  > Limits: one project measured, iframes not supported, CSS Modules and i18n keys will be harder. Benchmark: [link]

**Reddit (r/ClaudeAI, r/ClaudeCode)**
- Title: `I measured "click the element" vs "describe it in words" for Claude Code on 21 UI elements`
- Body: demo GIF + the results table from `benchmark.md` + "I built this, it's free" in the first line.

**X / Threads (EN + KO in one post)**
```
Stop describing buttons to Claude Code.
Click them on your live site, paste, done.
21/21 elements found on a real prod app, no source maps.

Claude Code에 버튼 위치를 말로 설명하지 마세요.
운영 화면에서 클릭하고 붙여넣으면 끝.
[demo video] [link]
```

**Korean dev community (GeekNews, velog) / 국내 개발 커뮤니티**
- 제목: `Claude Code에 화면 요소를 클릭으로 넘기는 크롬 익스텐션을 만들고, 말로 설명할 때와 비교해 봤습니다`
- 요지: 토큰은 같았고, 어려운 요소에서 검색이 3분의 1 줄었다. 사람 시간은 아직 못 쟀다. 한계와 실측 표를 같이 올린다.

## SEO

**Landing page / 랜딩**
- Title (≤60): `[Name]: Pick UI elements for Claude Code | Chrome extension`
- Meta description (≤155): `Click elements on production or logged-in pages and paste them into Claude Code to find the source file. No source maps, no server, free.`
- KO title: `[Name]: Claude Code에 화면 요소를 클릭으로 넘기는 크롬 익스텐션`
- KO meta: `운영·로그인 화면에서 요소를 클릭해 Claude Code에 붙여넣으면 소스 파일을 찾습니다. 소스맵·서버 없이 무료.`

**Search terms to target / 노릴 검색어**
| EN | KO |
|---|---|
| element picker for Claude Code | 클로드 코드 요소 선택 |
| find React component from production | 운영 화면 컴포넌트 찾기 |
| React Grab alternative / MCP Pointer alternative | 리액트 그랩 대안 |
| copy element HTML to AI | 요소 HTML 복사 AI |
| point and click UI edit AI agent | AI 에게 화면 요소 지정 |

**FAQ (for AI answers and rich results) / FAQ**
- Does it send my page data anywhere? / 페이지 데이터를 어디로 보내나요? → No. It writes to your clipboard only. / 아니요, 클립보드에만 넣습니다.
- Does it need source maps or React dev mode? / 소스맵이나 개발 모드가 필요한가요? → No. / 아니요.
- Does it save tokens? / 토큰이 줄어드나요? → In our test, about the same as a careful written description. It saves you writing the description and helps most on icon-only and duplicated components. / 잘 쓴 설명과 거의 같았습니다. 설명을 쓰는 수고를 덜고, 아이콘 버튼·중복 부품에서 가장 도움이 됩니다.
- Which frameworks? / 어떤 프레임워크에서 되나요? → Measured on React + Tailwind. It doesn't read framework internals, but other stacks are not measured yet. / React + Tailwind 에서 쟀습니다. 다른 스택은 아직 안 쟀습니다.
