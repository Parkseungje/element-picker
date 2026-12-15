# Promo copy / 홍보 문구 (EN + KO, draft v2, 2026-12-15)

Source of every number: `benchmark.md`. Product name: Pick2Code.
모든 수치의 근거는 `benchmark.md`. 제품 이름은 Pick2Code(픽투코드)다.

## Message / 핵심 메시지

For developers who no longer keep a local server open. The AI agent runs its own branch, dev server and mock data. You look at production, where the real data is, and click what should change.
로컬 서버를 띄워 놓고 개발하지 않는 개발자를 위한 도구다. 브랜치, 개발 서버, 목 데이터는 AI 에이전트가 직접 띄운다. 개발자는 실제 데이터가 흐르는 운영 화면을 보고, 고칠 곳을 클릭한다.

Order of argument / 말하는 순서: ① 로컬 서버를 더는 안 띄운다 → ② 그래서 보는 화면은 운영이다 → ③ 거기서 클릭해 AI 에게 넘긴다 → ④ 말 설명보다 확실하다(실측).

## Claims we can and cannot make / 쓸 수 있는 주장, 못 쓰는 주장

| Use / 쓴다 | Evidence / 근거 |
|---|---|
| Click an element on a deployed or logged-in page, paste into your AI coding tool, it finds the file and line / 배포·로그인 화면에서 클릭해 붙여넣으면 AI 가 파일과 줄을 찾는다 | 21/21, measured with Claude Code / Claude Code 로 잼 |
| Plain text, so you can paste it into any AI coding tool that reads your repo / 글로 복사되므로 레포를 읽는 AI 코딩 도구에 붙여넣을 수 있다 | Copy format / 복사 형식 |
| On hard elements (icon-only buttons, server text, desktop/mobile duplicates): 33% fewer searches, 23% faster, nothing left ambiguous / 어려운 요소에서 검색 33% 적고 23% 빠르고 확정 못한 것 0 | Public set, 12 elements |
| You don't have to write a description / 설명을 쓰지 않아도 된다 | Descriptions in the test took ~1,100 characters to write |
| No server, data stays in your clipboard / 서버 없음, 클립보드에만 | Architecture |

| Don't use / 안 쓴다 | Why / 이유 | Unlock / 풀리는 조건 |
|---|---|---|
| "Saves tokens" / "토큰 절약" | Measured about the same (+2%) / 거의 같았다 | Re-run with real, hurried user descriptions |
| "Saves N minutes" / "N분 절약" | Human time not measured / 사람 시간 안 잼 | Time 5 to 10 people |
| "Any framework" / "모든 프레임워크" | One React + Tailwind project / 프로젝트 하나 | Vue, Svelte, CSS Modules runs |
| "Tested with every AI agent" / "모든 AI 에서 확인" | Only Claude Code was measured / Claude Code 로만 쟀다 | Same benchmark on Codex, Cursor |
| "Nobody runs localhost anymore" / "이제 아무도 로컬 서버를 안 쓴다" | The maker's experience, not a statistic / 만든 사람의 경험이지 통계가 아니다 | A citable survey |

## Marketing / 마케팅

**Tagline / 태그라인**
- A: `Your AI runs localhost. You point at production.`
  `로컬 서버는 AI가 띄웁니다. 당신은 운영 화면에서 가리키기만 하세요.`
- B: `Click it on your live site. Your AI finds the code.`
  `운영 화면에서 클릭하면, AI가 코드를 찾습니다.`
- C: `Stop describing buttons to your AI.`
  `AI에게 버튼 위치를 말로 설명하지 마세요.`

Recommendation: A for the landing page and social posts (only true for people who work this way), B for the store (says what happens), C as a supporting line.
추천: 랜딩·SNS 는 A(이렇게 일하는 사람에게만 맞는 말), 스토어는 B(무슨 일이 일어나는지), C 는 보조 문구.

**Hero subhead / 랜딩 첫 화면 부제**
> Your agent already has its own branch, dev server and mock data. Stay on the live site with real data, click what should change, and paste it into your AI coding tool: "delete #1, make #2 bigger."
> 브랜치도 개발 서버도 목 데이터도 AI가 직접 띄웁니다. 실제 데이터가 흐르는 운영 화면을 보다가 고칠 곳을 클릭하고, 쓰는 AI 코딩 도구에 붙여넣으세요. "1번은 지우고 2번은 키워줘."

**Proof line / 근거 한 줄**
> On a real production app, Claude Code found all 21 picked elements. On the hard ones (icon-only buttons, text from the server, separate desktop and mobile components) it needed a third fewer searches than with a written description.
> 실제 운영 중인 서비스에서 고른 요소 21개를 Claude Code가 모두 찾았습니다. 아이콘 버튼, 서버에서 오는 글자, 데스크톱·모바일이 따로 있는 부품처럼 어려운 요소에서는 말로 설명할 때보다 검색이 3분의 1 적었습니다.

**CTA**: `Add to Chrome` / `Chrome에 추가`

## Developer / 개발자용

**GitHub README first screen / README 첫 화면**
```
# Pick2Code
For developers whose AI agent runs the dev server.
Pick elements on your live site and paste them into your AI coding tool
(Claude Code, Codex, Cursor and others that read your repo).
It copies the page URL, viewport width, visible text, nearest heading, 4 ancestors
and trimmed HTML, so the agent can grep your repo for the component.

로컬 서버를 띄워 놓고 개발하지 않는 AI 개발자를 위한 도구입니다. 운영 화면에서 요소를 골라
AI 코딩 도구에 붙여넣으세요. 페이지 주소, 화면 너비, 보이는 글자,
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
- Title: `Show HN: Pick2Code – I stopped running localhost, so I point AI at prod`
- First comment (EN only):
  > I stopped keeping a dev server open. My coding agent makes its own branch, starts its own server with MSW mocks and checks its own work. The only screen I look at now is production, with real data in it.
  > What was missing was a way to point. I kept writing "the second card, right side" and the agent kept editing the wrong one. Tools like React Grab need dev-mode info, which a production build doesn't have.
  > Pick2Code copies what's on the screen (URL, text, classes, ancestors, HTML) and lets the agent grep the repo. It only reads the page, and the fix still goes through your repo and your normal deploy. With Claude Code on one real React + Tailwind app, it found 21 of 21 elements. Against a careful written description, token use was about the same, but on the page with icon-only buttons and desktop/mobile duplicates it needed a third fewer searches and never left two candidates.
  > Limits: one project and one agent (Claude Code) measured, iframes not supported, CSS Modules and i18n keys will be harder. It's plain text, so other agents can read it, but I haven't measured them. Benchmark: [link]

**Reddit (r/ClaudeAI, r/ClaudeCode)** — Claude 사용자 채널이라 이름을 그대로 쓴다
- Title: `I measured "click the element" vs "describe it in words" for Claude Code on 21 UI elements`
- Body: demo GIF + the results table from `benchmark.md` + "I built this, it's free" in the first line.

**X / Threads (EN + KO in one post)**
```
I don't run localhost anymore. My AI agent does.
I look at production, click what should change, and paste.
Claude Code found 21/21 elements on a real prod app, no source maps.
21/21 elements found on a real prod app, no source maps.

로컬 서버는 이제 AI가 띄웁니다.
저는 운영 화면을 보다가 고칠 곳을 클릭해서 붙여넣습니다.
운영 화면에서 클릭하고 붙여넣으면 끝.
[demo video] [link]
```

**Korean dev community (GeekNews, velog) / 국내 개발 커뮤니티**
- 제목: `로컬 서버를 안 띄우고 개발하다 보니, 운영 화면에서 요소를 클릭해 AI에 넘기는 크롬 익스텐션을 만들었습니다`
- 요지: AI 가 자기 브랜치와 MSW 로 개발하니 내가 보는 화면은 운영뿐이었다. 거기서 요소를 가리키는 도구가 필요했다. 말로 설명할 때와 비교해 보니 토큰은 거의 같았고, 어려운 요소에서 검색이 3분의 1 줄었다(Claude Code 로 측정). 사람 시간은 아직 못 쟀다. 한계와 실측 표를 같이 올린다.

## SEO

**Landing page / 랜딩**
- Title (≤60): `Pick2Code: Point your AI coding agent at production UI`
- Meta description (≤155): `No local server open? Click elements on your live site and paste them into your AI coding agent so it can find the source file. No source maps. Free.`
- KO title: `Pick2Code: 운영 화면에서 클릭해 AI에게 넘기는 크롬 익스텐션`
- KO meta: `로컬 서버를 띄우지 않는 AI 개발자를 위한 도구. 운영 화면에서 요소를 클릭해 AI 코딩 도구에 붙여넣으면 소스 파일을 찾습니다. 무료.`

**Search terms to target / 노릴 검색어**
| EN | KO |
|---|---|
| element picker for AI coding agents | AI 코딩 요소 선택 |
| element picker for Claude Code / Cursor / Codex | 클로드 코드·커서 요소 선택 |
| edit production UI with AI agent | 운영 화면 보면서 AI 로 수정 |
| find React component from production | 운영 화면 컴포넌트 찾기 |
| React Grab alternative / MCP Pointer alternative | 리액트 그랩 대안 |
| copy element HTML to AI | 요소 HTML 복사 AI |
| point and click UI edit AI agent | AI 에게 화면 요소 지정 |

**FAQ (for AI answers and rich results) / FAQ**
- Which AI tools does it work with? / 어떤 AI 에서 쓰나요? → It copies plain text, so paste it into any AI coding tool that can read your repo. Accuracy was measured with Claude Code only. / 글로 복사되므로 레포를 읽는 AI 코딩 도구에 붙여넣으면 됩니다. 정확도는 Claude Code 로만 쟀습니다.
- Does it change my production site? / 운영 사이트를 바꾸나요? → No. It reads the page and copies text. Your AI edits the repo, and you deploy as usual. / 아니요. 화면을 읽어 복사만 합니다. AI 는 레포를 고치고, 배포는 평소처럼 합니다.
- Can I still use it on localhost? / 로컬 화면에서도 되나요? → Yes. / 네.
- Does it send my page data anywhere? / 페이지 데이터를 어디로 보내나요? → No. It writes to your clipboard only. / 아니요, 클립보드에만 넣습니다.
- Does it need source maps or React dev mode? / 소스맵이나 개발 모드가 필요한가요? → No. / 아니요.
- Does it save tokens? / 토큰이 줄어드나요? → In our test, about the same as a careful written description. It saves you writing the description and helps most on icon-only and duplicated components. / 잘 쓴 설명과 거의 같았습니다. 설명을 쓰는 수고를 덜고, 아이콘 버튼·중복 부품에서 가장 도움이 됩니다.
- Which frameworks? / 어떤 프레임워크에서 되나요? → Measured on React + Tailwind. It doesn't read framework internals, but other stacks are not measured yet. / React + Tailwind 에서 쟀습니다. 다른 스택은 아직 안 쟀습니다.
