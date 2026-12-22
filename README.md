<img src="extension/icons/icon.svg" alt="" width="72" height="72">

# Pick2Code

**Your AI runs localhost. You point at production.**

[Add to Chrome](https://chromewebstore.google.com/detail/pick2code/cedihekbpdghinhghbcfianehbhalbed) (free)

English | [한국어](#한국어)

Pick2Code is a Chrome extension for maintaining web apps that are already live. A long customer name breaks a table, a label is wrong, a button is too small to tap. You notice it on production, where the real data is. Click it there, copy, and paste it into your AI coding tool, which searches your repo for the code.

You don't need a local server just to show your AI one button. Your agent can run its own branch, dev server and mock data while you stay on the live page.

![Two elements picked on a live orders page, each with a number badge](store/images/en-1-pick.png)

## When it helps most

- **A problem shows up only with real data.** Pick the broken element where you found it, without recreating the same state locally.
- **You don't know which file it is.** Someone else built the screen, or you haven't touched it for months.
- **Small fixes pile up.** Pick several elements and send them in one request: "Cut #1 to one line, fix the wording of #2."
- **Someone asks for a change.** Open the page they mean, click the element, and hand it to your AI.

It helps less when you build a new screen from scratch, because there is nothing to click yet.

## Set your code folder first

Do this once per site. Right-click the extension icon, choose **Options**, and under **Repos by site** enter the site address and the folder that holds its code. It saves as you type. Pick2Code turns on once one site is set, and you can list up to 5.

When the page address starts with a site address, the copy starts with that repo path, so your AI knows where to look for the file and edit it. Subdomains count: `example.com` also covers `shop.example.com`. If two sites match, the longer one wins. On a site you have not listed, picking still works: the preview tells you in bold that no repo is set for that site, and the copy has no repo line.

If your frontend and backend are separate repos, use the parent folder that holds both:

```text
~/code/fernhill        ← set this one
├── fernhill-web       frontend
└── fernhill-api       backend
```

Pick2Code only copies the path as text. It does not open the folder.

## How it works

1. Press `Alt+A` or click the extension icon on any web page.
2. Click an element. `Shift`+click to add more. Each one gets a number.
3. Press `Ctrl+C` (`Cmd+C` on Mac) to check the text, then press it again to copy.
4. Paste it into your AI coding tool and ask, for example: `Cut #1 to one line with an ellipsis. Make #2 easier to click.`

| Key | What it does |
|---|---|
| `↑` | Move to the outer element |
| `↓` | Move back to the inner element |
| `Esc` | Exit |

## What gets copied

```text
Find the source files that render the elements below.
Repo: ~/code/fernhill (this is the deployed page, so check the remote default branch too if the local copy is behind)
Page: https://demo.example/orders
Viewport width: 1280px

[1]
Text: Willow Lane Community Garden Growers' Association
Heading: Orders this week
Ancestors: td.order-customer > tr.order-row > tbody > table.order-table > …
HTML: <span class="customer-name">Willow Lane Community Garden Growers' Association</span>

[2]
Text: Refund
Heading: Orders this week
Ancestors: td > tr.order-row > tbody > table.order-table > …
HTML: <button class="refund">Refund</button>
```

Your AI searches the repo with these clues. Source maps and React dev mode are not needed. The copy is plain text, so you can paste it into Claude Code, Codex, Cursor or another tool that reads your repo.

## Install

Install [Pick2Code from the Chrome Web Store](https://chromewebstore.google.com/detail/pick2code/cedihekbpdghinhghbcfianehbhalbed). It's free and needs Chrome 120 or later.

Next, [set your code folder](#set-your-code-folder-first). The options also have the language (11 available, English by default) and personal data masking.

## Privacy

- Pick2Code has no server. The copied text goes to your clipboard only.
- It reads your site and never edits it. Your AI changes the code in your repo, and you deploy as usual.
- Phone numbers, emails, ID and card numbers, long numbers and form values are masked before copying. **Names and addresses are not detected**, so check the preview before you copy.
- It runs only in the tab where you turn it on. Permissions: `activeTab`, `scripting`, `storage`, `clipboardWrite`.

Read the full [privacy policy](PRIVACY.md).

## Does the AI find the right file?

With the finished extension, we copied 33 elements drawn at random from public pages of four small web apps made by the developer of Pick2Code. Claude Code found the right file and line for all 33. One app uses Vue with Tailwind, one React with plain CSS, and two Next.js with Tailwind.

We also compared the copied text with a careful written description on a larger production web app (React + Tailwind). Both found all 21 elements and used about the same number of tokens. The copied text helped on the harder page, with icon-only buttons and separate desktop and mobile components: a third fewer searches, and no element left with two candidates. That text was extracted by hand in the same format before the extension was built.

Each test was run once, so your project may differ. See the [full benchmark](marketing/benchmark.md).

## Limits

- Elements inside iframes cannot be picked.
- Chrome blocks extensions on some pages, such as `chrome://` pages and the Chrome Web Store. Pick2Code shows a notice there.
- Other AI tools, and projects with Svelte, CSS Modules or translation keys, have not been measured yet.

Found a problem? [Open an issue](https://github.com/Parkseungje/element-picker/issues).

---

# 한국어

**로컬 서버는 AI가 띄웁니다. 당신은 운영 화면에서 가리키기만 하세요.**

[English](#pick2code) | 한국어

Pick2Code는 이미 운영 중인 웹 서비스를 유지보수할 때 쓰는 크롬 확장입니다. 긴 고객 이름에 표가 깨지고, 문구가 틀렸고, 버튼이 작아 누르기 어렵습니다. 이런 문제는 실제 데이터가 있는 운영 화면에서 눈에 띕니다. 그 자리에서 클릭해 복사하고, 쓰는 AI 코딩 도구에 붙여넣으세요. AI가 레포에서 코드를 찾습니다.

버튼 하나를 보여 주려고 로컬 서버를 띄우지 않아도 됩니다. 브랜치, 개발 서버, 목 데이터는 AI 코딩 에이전트에 맡기고 운영 화면을 보면 됩니다.

![운영 중인 주문 화면에서 요소 두 개를 골라 번호표가 붙은 모습](store/images/ko-1-pick.png)

## 이럴 때 가장 쓸모 있습니다

- **실제 데이터에서만 보이는 문제를 찾았을 때.** 로컬에서 같은 상태를 다시 만들지 않고, 발견한 자리에서 고릅니다.
- **어느 파일인지 모를 때.** 다른 사람이 만든 화면이나 몇 달 동안 안 본 화면을 고칠 때입니다.
- **작은 수정이 쌓였을 때.** 여러 요소를 골라 한 번에 요청합니다. "1번은 한 줄로 줄이고, 2번은 문구를 고쳐줘."
- **수정 요청을 받았을 때.** 요청받은 화면을 열고, 그 요소를 클릭해 AI에게 넘깁니다.

새 화면을 처음부터 만들 때는 아직 클릭할 요소가 없어 쓸 일이 적습니다.

## 먼저 코드 폴더를 설정하세요

사이트마다 한 번만 하면 됩니다. 확장 아이콘을 오른쪽 클릭해 **옵션**을 열고, **사이트별 레포**에 사이트 주소와 그 코드가 있는 폴더를 적습니다. 적는 대로 저장됩니다. 하나 이상 적어야 Pick2Code가 켜지고, 5개까지 넣을 수 있습니다.

페이지 주소가 사이트 주소로 시작하면 그 레포 경로가 복사되는 글의 첫머리에 들어가서, AI가 어디서 파일을 찾아 고쳐야 하는지 알게 됩니다. 하위 도메인도 포함합니다. `example.com`을 적으면 `shop.example.com`에도 맞습니다. 두 개가 맞으면 더 길게 적은 쪽을 씁니다. 적어 두지 않은 사이트에서도 고르고 복사할 수 있습니다. 이때는 미리보기가 그 사이트에 설정된 레포가 없다고 굵은 글씨로 알리고, 복사되는 글에 레포 줄이 빠집니다.

프론트엔드와 백엔드 레포가 따로 있으면 둘이 함께 든 상위 폴더를 적으세요.

```text
~/code/fernhill        ← 이 폴더를 적습니다
├── fernhill-web       프론트엔드
└── fernhill-api       백엔드
```

Pick2Code는 경로를 글로 복사할 뿐 폴더를 열어 보지 않습니다.

## 쓰는 법

1. 웹 화면에서 `Alt+A`를 누르거나 확장 아이콘을 클릭합니다.
2. 요소를 클릭합니다. 더 고르려면 `Shift`+클릭합니다. 고른 순서대로 번호가 붙습니다.
3. `Ctrl+C`(맥은 `Cmd+C`)로 복사할 글을 확인하고, 한 번 더 눌러 복사합니다.
4. AI 코딩 도구에 붙여넣고 요청합니다. "1번은 한 줄로 줄이고 넘치면 말줄임표로, 2번은 누르기 쉽게 키워줘."

| 키 | 하는 일 |
|---|---|
| `↑` | 바깥 요소로 옮기기 |
| `↓` | 안쪽 요소로 돌아가기 |
| `Esc` | 끄기 |

## 복사되는 내용

```text
아래 요소를 그리는 소스 파일을 찾아줘.
레포: ~/code/fernhill (운영 화면 기준이니 로컬이 뒤처졌으면 원격 기본 브랜치도 확인)
페이지: https://demo.example/orders
화면 너비: 1280px

[1]
글자: 버드나무길 공동 텃밭 가꾸기 주민 모임 북쪽 구역
제목: 이번 주 주문
상위: td.order-customer > tr.order-row > tbody > table.order-table > …
HTML: <span class="customer-name">버드나무길 공동 텃밭 가꾸기 주민 모임 북쪽 구역</span>

[2]
글자: 환불
제목: 이번 주 주문
상위: td > tr.order-row > tbody > table.order-table > …
HTML: <button class="refund">환불</button>
```

AI는 이 단서로 레포를 검색합니다. 소스맵이나 React 개발 모드는 필요 없습니다. 글로 복사되므로 Claude Code, Codex, Cursor처럼 레포를 읽는 도구에 붙여넣으면 됩니다.

## 설치

[크롬 웹스토어에서 Pick2Code를 설치하세요](https://chromewebstore.google.com/detail/pick2code/cedihekbpdghinhghbcfianehbhalbed?hl=ko). 지금은 무료이고 크롬 120 이상에서 동작합니다.

이어서 [코드 폴더를 설정하세요](#먼저-코드-폴더를-설정하세요). 옵션에서 언어(11개, 기본은 영어)와 개인정보 가리기도 정할 수 있습니다.

## 개인정보

- 서버가 없습니다. 복사한 글은 클립보드에만 들어갑니다.
- 사이트는 읽기만 하고 고치지 않습니다. AI는 레포의 코드를 고치고, 배포는 평소처럼 하면 됩니다.
- 전화번호, 이메일, 신분증·카드 번호, 긴 숫자, 입력값은 복사 전에 가립니다. **이름과 주소는 찾아내지 못하므로** 미리보기에서 확인하세요.
- 선택 모드를 켠 탭에서만 동작합니다. 권한은 `activeTab`, `scripting`, `storage`, `clipboardWrite`입니다.

자세한 내용은 [개인정보처리방침](PRIVACY.md#개인정보처리방침)에 있습니다.

## AI가 파일을 잘 찾나요?

완성된 확장으로 작은 웹 서비스 4개의 공개 화면에서 무작위로 뽑은 요소 33개를 복사했고, Claude Code가 33개 모두 맞는 파일과 줄을 찾았습니다. 4개 모두 Pick2Code 개발자가 만든 것으로, Vue + Tailwind 하나, React + 일반 CSS 하나, Next.js + Tailwind 둘입니다.

더 큰 운영 중인 웹 서비스 하나(React + Tailwind)에서는 말로 꼼꼼히 설명했을 때와 비교했습니다. 둘 다 요소 21개를 모두 찾았고 토큰도 거의 같았습니다. 차이는 아이콘만 있는 버튼과 데스크톱·모바일용이 따로 있는 부품이 섞인 어려운 화면에서 났습니다. 검색이 3분의 1 적었고, 후보가 둘로 남은 요소가 없었습니다. 이 비교는 확장을 만들기 전에 같은 형식을 손으로 뽑아 쟀습니다.

모두 한 번씩만 잰 결과라 프로젝트에 따라 다를 수 있습니다. [실측 전체 보기](marketing/benchmark.md)

## 한계

- iframe 안의 요소는 고를 수 없습니다.
- `chrome://` 페이지나 크롬 웹스토어처럼 크롬이 확장을 막는 화면에서는 동작하지 않고 안내가 뜹니다.
- 다른 AI 도구와 Svelte, CSS Modules, 번역 키를 쓰는 프로젝트에서는 아직 재지 않았습니다.

문제를 발견하면 [이슈를 남겨 주세요](https://github.com/Parkseungje/element-picker/issues).
