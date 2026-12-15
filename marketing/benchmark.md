# Benchmark
# 실측

2026-12-15. Two separate tests, one run each. 서로 다른 실측 두 가지, 각각 1회 실행.

# 1. Finished extension, 33 elements / 완성된 확장, 요소 33개

We picked elements with the real extension on deployed pages and gave only the copied text to Claude Code (Explore subagents, one per app, same instructions). The correct file and line were worked out separately from the source code and compared one by one.

배포된 화면에서 실제 확장으로 요소를 고르고, 복사한 글만 Claude Code(Explore 서브에이전트, 서비스마다 하나, 같은 지시문)에 넘겼다. 정답 파일과 줄은 코드에서 따로 찾아 하나씩 비교했다.

| App / 서비스 | Correct / 맞힘 | Left ambiguous / 확정 못함 |
|---|---|---|
| Vue + Tailwind | 9/9 | 0 |
| React + plain CSS / 일반 CSS | 7/7 | 0 |
| Next.js + Tailwind (A) | 9/9 | 0 |
| Next.js + Tailwind (B) | 8/8 | 0 |
| **Total / 합계** | **33/33** | **0** |

- A script drew the elements at random. The first draw had many elements of the same shape, so before any AI run we drew again and skipped repeated shapes.
  요소는 스크립트가 무작위로 뽑았다. 첫 추첨에 같은 모양이 많아, AI에게 넘기기 전에 같은 모양을 건너뛰도록 다시 뽑았다.
- The test found a bug: for a badge placed above its card title, the copied text named the previous card's title. The agent noticed and still found the right line. We fixed the bug and copied the same 33 elements again: only that heading changed. The AI run was not repeated after the fix.
  재면서 오류를 하나 찾았다. 카드 제목보다 위에 있는 배지에 앞 카드의 제목이 적혔다. 에이전트는 이를 알아채고 맞는 줄을 찾았다. 고친 뒤 같은 33개를 다시 복사하니 그 제목 하나만 바뀌었다. AI 실행은 고친 뒤 다시 하지 않았다.

Limits: four small projects, all made by the developer of Pick2Code; public pages only, 1440px wide; Claude Code only; no comparison with a written description.

한계: 네 개 모두 Pick2Code 개발자가 만든 작은 프로젝트다. 너비 1440px의 공개 화면만, Claude Code로만 쟀고, 말로 설명했을 때와 비교하지 않았다.

# 2. Copied context vs. written description, 21 elements / 복사본 vs 말로 설명, 요소 21개

One run per condition, before the extension was built. 확장을 만들기 전, 조건마다 1회 실행.

## What we compared / 무엇을 비교했나

The same 21 UI elements from one production web app (React + Tailwind, two apps in one monorepo, built without source maps). A Claude Code agent (Explore subagent, same model, same instructions) had to find the JSX file and line that renders each element.

실제 운영 중인 웹 서비스 하나(React + Tailwind, 모노레포 안 앱 두 개, 소스맵 없음)의 같은 요소 21개. Claude Code 에이전트(같은 모델, 같은 지시문)가 요소마다 그리는 JSX 파일과 줄을 찾았다.

| Condition / 조건 | Input / 넘긴 것 |
|---|---|
| **Copied context / 복사본** | The extension's copy format: page URL, viewport width, visible text, nearest heading, 4 ancestors, outerHTML / 익스텐션 복사 형식 |
| **Written description / 말로 설명** | Page URL plus a careful plain-language description: exact visible text, color, position / 페이지 주소 + 보이는 글자·색·위치를 정확히 적은 설명 |

The written descriptions were written by someone who had already seen the HTML, so they are better than what most people type in a hurry. Treat them as a best case for the written side.

말로 쓴 설명은 HTML을 이미 본 사람이 썼다. 보통 급하게 쓰는 설명보다 정확하므로, 말로 설명하는 쪽에 유리한 조건이다.

## Results / 결과

| Set / 묶음 | Condition / 조건 | Tokens / 토큰 | Agent time / 시간 | Searches (tool calls) / 검색 횟수 | Correct / 맞힘 | Left ambiguous / 확정 못함 |
|---|---|---|---|---|---|---|
| Public pages, 12 elements (icon-only buttons, server text, desktop/mobile duplicates) / 공개 화면 12개 | Copied / 복사본 | 87,015 | 79.6 s | 16 | 12/12 | 0 |
| | Written / 말로 | 82,430 | 103.4 s | 24 | 12/12 | 2 |
| Logged-in form, 9 elements (every element has unique visible text) / 로그인 후 폼 9개 | Copied / 복사본 | 92,359 | 77.3 s | 16 | 9/9 | 0 |
| | Written / 말로 | 93,020 | 71.9 s | 16 | 9/9 | 0 |
| **Total / 합계** | Copied / 복사본 | 179,374 | 156.9 s | 32 | 21/21 | 0 |
| | Written / 말로 | 175,450 | 175.3 s | 40 | 21/21 | 2 |

"Left ambiguous" means the agent's first pick was right but it reported two candidates (desktop and mobile versions of the same control) and could not say which one was on screen. The copied context settled it from classes like `max-md:hidden` and `aria-controls`.

"확정 못함"은 1순위는 맞았지만 데스크톱용과 모바일용 두 후보 중 화면에 있는 것을 고르지 못한 경우다. 복사본은 `max-md:hidden`, `aria-controls` 같은 class·속성으로 갈랐다.

## What this says / 해석

- **Tokens: no saving.** Total tokens were about the same (+2% for the copied context). Do not claim token savings.
  **토큰은 줄지 않았다.** 거의 같다(복사본 +2%). 토큰 절감은 홍보에 쓰지 않는다.
- **Hard elements: fewer searches, faster.** On the public set (icon-only buttons, text that comes from the server, components with separate desktop and mobile versions) the copied context took 33% fewer searches, finished 23% faster, and left nothing ambiguous.
  **어려운 요소에서 차이가 났다.** 아이콘 버튼, 서버에서 오는 글자, 데스크톱·모바일이 따로 있는 부품이 섞인 공개 화면에서 검색 33% 적게, 23% 빨리 찾았고 확정 못한 것이 없었다.
- **Easy elements: no difference.** When every element has unique visible text, a good description works as well.
  **쉬운 요소에서는 차이가 없었다.** 요소마다 고유한 글자가 보이면 잘 쓴 설명도 똑같이 찾는다.
- **The written side needed someone to write it.** The 21 descriptions above are about 1,100 Korean characters that a person had to write while looking at the screen. With the extension that step is clicks. The time a person spends writing was not measured.
  **말로 설명하려면 누군가 써야 한다.** 위 설명 21개는 화면을 보며 쓴 약 1,100자다. 익스텐션은 이 단계를 클릭으로 바꾼다. 사람이 쓰는 데 걸린 시간은 재지 않았다.

## Not measured yet / 아직 안 잰 것

| Claim we would like to make / 쓰고 싶은 주장 | Why not yet / 아직 못 쓰는 이유 | What would unlock it / 필요한 근거 |
|---|---|---|
| "Saves you N minutes vs. finding the file yourself" / "직접 찾는 것보다 N분 빠르다" | Human search time was not measured / 사람이 직접 찾는 시간은 안 쟀다 | Time 5 to 10 people finding the same elements with DevTools + search, vs. with the extension / 5~10명이 같은 요소를 개발자도구+검색으로 찾는 시간과 익스텐션 사용 시간 비교 |
| "Fewer tokens than describing in words" / "말로 설명보다 토큰이 적다" | Measured: about the same / 재보니 거의 같았다 | Re-run with real, hurried descriptions from users instead of a best-case description / 이상적인 설명 대신 실제 사용자가 급하게 쓴 설명으로 다시 재기 |
| "Works on any framework" / "모든 프레임워크에서 된다" | Only React, Vue and Next.js projects without i18n / 다국어 없는 React, Vue, Next.js 프로젝트만 쟀다 | Repeat on Svelte, CSS Modules, i18n projects / 다른 스택에서 반복 |
| "Accurate on large codebases" with the finished extension / 완성된 확장이 큰 코드에서도 정확하다 | The 33 elements came from small projects / 33개는 작은 프로젝트에서 나왔다 | Re-run on a large production app / 큰 운영 서비스에서 다시 재기 |

Limits of test 2: one run per condition, one project, elements chosen by the tester, copied-context runs were done earlier the same day than written runs.

두 번째 실측의 한계: 조건마다 1회, 프로젝트 1개, 요소는 재는 사람이 골랐고, 복사본 실행은 같은 날 더 이른 시각에 했다.
