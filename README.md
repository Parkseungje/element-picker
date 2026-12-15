<img src="extension/icons/icon.svg" alt="" width="72" height="72">

# Pick2Code

**Your AI runs localhost. You point at production.**

English | [한국어](#한국어)

Pick2Code is a Chrome extension for developers whose AI coding agent runs the dev server. The agent has its own branch, server and mock data, so the screen you look at is production, with real data in it. Click what should change there, copy, and paste it into your AI coding tool.

![Two elements picked on a live orders page, each with a number badge](store/images/en-1-pick.png)

## Set your code folder first

Do this once. Right-click the extension icon, choose **Options**, and fill in **Repo root path** with the folder that holds your code. It saves as you type.

Every copy starts with this path, so your AI knows where to look for the file and edit it. If your frontend and backend are separate repos, use the parent folder that holds both:

```text
~/code/fernhill        ← set this one
├── fernhill-web       frontend
└── fernhill-api       backend
```

Pick2Code only copies the path as text. It does not open the folder. If you leave it empty, the copy says "current folder", and your AI searches wherever you have it open.

## How it works

1. Press `Alt+Shift+E` or click the extension icon on any web page.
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

Pick2Code is not on the Chrome Web Store yet. To load it yourself (Chrome 120 or later):

1. Download or clone this repository.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.

There is no build step. Next, [set your code folder](#set-your-code-folder-first). The options also have the language (11 available, English by default) and personal data masking.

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
- Chrome blocks extensions on some pages, such as `chrome://` pages and the Chrome Web Store.
- Other AI tools, and projects with Svelte, CSS Modules or translation keys, have not been measured yet.

Found a problem? [Open an issue](https://github.com/Parkseungje/element-picker/issues).

---

# 한국어

**로컬 서버는 AI가 띄웁니다. 당신은 운영 화면에서 가리키기만 하세요.**

[English](#pick2code) | 한국어

Pick2Code는 로컬 서버를 띄워 놓고 개발하지 않는 AI 개발자를 위한 크롬 확장입니다. 브랜치, 개발 서버, 목 데이터는 AI 코딩 에이전트가 직접 띄웁니다. 그래서 개발자가 보는 화면은 실제 데이터가 흐르는 운영 화면입니다. 거기서 고칠 곳을 클릭해 복사하고, 쓰는 AI 코딩 도구에 붙여넣으세요.

![운영 중인 주문 화면에서 요소 두 개를 골라 번호표가 붙은 모습](store/images/ko-1-pick.png)

## 먼저 코드 폴더를 설정하세요

처음 한 번만 하면 됩니다. 확장 아이콘을 오른쪽 클릭해 **옵션**을 열고, **레포 루트 경로**에 코드가 있는 폴더를 적습니다. 적는 대로 저장됩니다.

이 경로가 복사되는 글의 첫머리에 들어가서, AI가 어디서 파일을 찾아 고쳐야 하는지 알게 됩니다. 프론트엔드와 백엔드 레포가 따로 있으면 둘이 함께 든 상위 폴더를 적으세요.

```text
~/code/fernhill        ← 이 폴더를 적습니다
├── fernhill-web       프론트엔드
└── fernhill-api       백엔드
```

Pick2Code는 경로를 글로 복사할 뿐 폴더를 열어 보지 않습니다. 비워 두면 "현재 폴더"라고 적히고, AI는 지금 열려 있는 폴더에서 찾습니다.

## 쓰는 법

1. 웹 화면에서 `Alt+Shift+E`를 누르거나 확장 아이콘을 클릭합니다.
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

아직 크롬 웹스토어에는 없습니다. 크롬 120 이상에서 직접 불러올 수 있습니다.

1. 이 저장소를 내려받거나 클론합니다.
2. `chrome://extensions`를 열고 **개발자 모드**를 켭니다.
3. **압축해제된 확장 프로그램을 로드합니다**를 누르고 `extension` 폴더를 고릅니다.

빌드 과정은 없습니다. 이어서 [코드 폴더를 설정하세요](#먼저-코드-폴더를-설정하세요). 옵션에서 언어(11개, 기본은 영어)와 개인정보 가리기도 정할 수 있습니다.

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
- `chrome://` 페이지나 크롬 웹스토어처럼 크롬이 확장을 막는 화면에서는 동작하지 않습니다.
- 다른 AI 도구와 Svelte, CSS Modules, 번역 키를 쓰는 프로젝트에서는 아직 재지 않았습니다.

문제를 발견하면 [이슈를 남겨 주세요](https://github.com/Parkseungje/element-picker/issues).
