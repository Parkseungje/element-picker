// 확장 아이콘과 스토어·홍보 이미지를 다시 만든다.
// 실행: puppeteer-core 를 설치한 뒤 node store/images/source/render.mjs
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
const CHROME = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const EXTENSION = at('../../../extension');
const DEMO_URL = 'https://demo.example/orders';
const icon = fs.readFileSync(at('../../../extension/icons/icon.svg'), 'utf8');
const icon16 = fs.readFileSync(at('icon-16.svg'), 'utf8');
const sized = (svg, px) => svg.replace(/width="\d+" height="\d+" role/, `width="${px}" height="${px}" role`);
const escapeHtml = (text) => text.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

const COPY = {
  en: {
    pick: ['Click what to change on your live site', 'Problems like this long name show up only with real data.'],
    copy: ['Copy the clues your AI needs', 'Page URL, visible text, parent elements and HTML, numbered in the order you picked.'],
    paste: ['Paste it into your AI coding tool and ask', 'It is plain text, with the same numbers you saw on the page.'],
    options: ['Phone numbers and emails are masked first', 'Text goes to your clipboard only. The interface comes in 11 languages.'],
    ask: 'Cut #1 to one line with an ellipsis. Make #2 easier to click.',
  },
  ko: {
    pick: ['운영 화면에서 고칠 곳을 클릭하세요', '이렇게 긴 이름은 실제 데이터가 있어야 보입니다.'],
    copy: ['AI가 찾을 단서를 복사합니다', '페이지 주소, 보이는 글자, 상위 요소, HTML을 고른 순서대로 번호를 붙여 담습니다.'],
    paste: ['AI 코딩 도구에 붙여넣고 요청하세요', '화면에서 본 번호가 그대로 들어 있는 글입니다.'],
    options: ['전화번호와 이메일은 먼저 가립니다', '복사한 내용은 클립보드에만 들어갑니다. 화면 문구는 11개 언어로 나옵니다.'],
    ask: '1번은 한 줄로 줄이고 넘치면 말줄임표로, 2번은 누르기 쉽게 키워줘.',
  },
};

const FONT = `'Segoe UI Variable Display', 'Segoe UI', 'Malgun Gothic', sans-serif`;
const BASE = `* { box-sizing: border-box; } body { margin: 0; overflow: hidden; background: #fff; color: #241b35; font-family: ${FONT}; } svg { display: block; flex: none; }`;

const browser = await puppeteer.launch({ executablePath: CHROME, pipe: true, enableExtensions: true, headless: true });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function shoot(html, width, height, file, transparent = false) {
  const page = await browser.newPage();
  await page.setViewport({ width, height });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  const over = await page.evaluate(() => [...document.querySelectorAll('h1, p, .fit')].some((e) => e.scrollWidth > e.clientWidth + 1) || document.documentElement.scrollHeight > innerHeight);
  if (over) console.log('넘침:', file);
  await page.screenshot({ path: at(file), omitBackground: transparent });
  await page.close();
}

const framed = ([title, text], body) => `<style>${BASE}
  header { display: flex; align-items: center; gap: 22px; height: 140px; padding: 0 40px; background: #d1006c; color: #fff; }
  h1 { margin: 0; font-size: 36px; line-height: 1.2; letter-spacing: -0.01em; } p { margin: 6px 0 0; font-size: 19px; }
  .body { height: 660px; overflow: hidden; } .body > img { display: block; }
  </style><header><div><h1>${title}</h1><p>${text}</p></div></header><div class="body">${body}</div>`;
const asImage = (buffer) => `<img src="data:image/png;base64,${Buffer.from(buffer).toString('base64')}" width="1280" height="660">`;

try {
  for (const px of [16, 32, 48]) {
    await shoot(`<style>${BASE} body { background: none; }</style>${sized(px === 16 ? icon16 : icon, px)}`, px, px, `../../../extension/icons/${px}.png`, true);
  }
  // 웹스토어는 128px 아이콘의 그림을 96px 로 두고 둘레 16px 을 비우라고 한다.
  await shoot(`<style>${BASE} body { padding: 16px; background: none; }</style>${sized(icon, 96)}`, 128, 128, '../../../extension/icons/128.png', true);

  const id = await browser.installExtension(EXTENSION);
  const extension = (await browser.extensions()).get(id);
  await browser.defaultBrowserContext().overridePermissions(new URL(DEMO_URL).origin, ['clipboard-read', 'clipboard-write']);
  const options = await browser.newPage();
  await options.setViewport({ width: 1280, height: 660 });
  await options.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);

  for (const [lang, text] of Object.entries(COPY)) {
    const save = (name, caption, body) => shoot(framed(caption, body), 1280, 800, `../${lang}-${name}.png`);
    await options.bringToFront();
    await options.goto(`chrome-extension://${id}/options.html`);
    await options.evaluate((language) => chrome.storage.local.set({ language, repoPath: '~/code/fernhill' }), lang);
    await options.reload();
    await sleep(500);
    const optionsShot = await options.screenshot();

    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 660 });
    await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
    await page.setRequestInterception(true);
    page.on('request', (request) =>
      request.url().startsWith(DEMO_URL)
        ? request.respond({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(at('demo.html'), 'utf8') })
        : request.abort(),
    );
    await page.goto(`${DEMO_URL}?lang=${lang}`);
    await page.triggerExtensionAction(extension);
    await sleep(600);
    const center = (selector) => page.evaluate((s) => {
      const r = document.querySelector(s).getBoundingClientRect();
      return [r.left + r.width / 2, r.top + r.height / 2];
    }, selector);
    await page.mouse.click(...(await center('tr:nth-child(2) .customer-name')));
    await page.keyboard.down('Shift');
    await page.mouse.click(...(await center('tr:nth-child(2) .refund')));
    await page.keyboard.up('Shift');
    await page.mouse.move(...(await center('.btn-primary')));
    await sleep(150);
    await save('1-pick', text.pick, asImage(await page.screenshot()));
    await page.keyboard.down('Control');
    await page.keyboard.press('c');
    await page.keyboard.up('Control');
    await sleep(400);
    await save('2-copy', text.copy, asImage(await page.screenshot()));
    await page.keyboard.down('Control');
    await page.keyboard.press('c');
    await page.keyboard.up('Control');
    await sleep(400);
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    if (!copied.includes('[2]')) throw new Error('복사된 글이 없다');
    await page.close();

    await save('3-paste', text.paste, `<style>.body { padding: 34px 40px; background: #1d1729; }
      .chat { display: flex; flex-direction: column; height: 100%; padding: 26px 30px; border: 1px solid #5b4d73; border-radius: 12px; background: #2a2238; color: #cfc6de; font: 15px/1.6 'Cascadia Code', Consolas, 'Malgun Gothic', monospace; }
      .chat pre { flex: 1; min-height: 0; margin: 0; overflow: hidden; font: inherit; white-space: pre-wrap; overflow-wrap: anywhere; }
      .chat b { margin-top: 18px; color: #fff; font: 600 23px/1.4 ${FONT}; } .chat b::after { content: ''; display: inline-block; width: 2px; height: 1.1em; margin-left: 4px; background: #ff6bb0; vertical-align: -0.18em; }
      </style><div class="chat"><pre class="fit">${escapeHtml(copied)}</pre><b>${text.ask}</b></div>`);
    await save('4-options', text.options, asImage(optionsShot));
  }

  // 제품 화면처럼 고를 곳에 테두리와 번호표를 붙인다.
  const PICKED = `.picked { position: relative; display: inline-block; padding: 0 0.14em; outline: 0.055em solid #d1006c; outline-offset: 0.02em; border-radius: 0.03em; }
    .picked i { position: absolute; right: -0.075em; bottom: calc(100% + 0.02em); padding: 0.1em 0.42em; border-radius: 0.2em 0.2em 0 0.2em; background: #d1006c; color: #fff; font: 700 0.36em/1.35 ${FONT}; }`;
  const picked = (word) => `<span class="picked">${word}<i>1</i></span>`;
  const brand = (px) => `<div class="brand">${sized(icon, px)}<span>Pick2Code</span></div>`;

  await shoot(`<style>${BASE} body { padding: 34px 32px; background: #ffe9f4; } .brand { display: flex; align-items: center; gap: 16px; font-size: 40px; font-weight: 700; letter-spacing: -0.02em; }
    ${PICKED} h1 { margin: 44px 0 0; font-size: 33px; line-height: 1.3; letter-spacing: -0.015em; }</style>
    ${brand(64)}<h1>Click it ${picked('live.')}<br>Your AI finds the code.</h1>`, 440, 280, '../promo-small-440x280.png');

  const wide = (width, height, font, pad, file) => shoot(`<style>${BASE} body { display: flex; flex-direction: column; justify-content: space-between; height: ${height}px; padding: ${pad}px; background: #ffe9f4; }
    .brand { display: flex; align-items: center; gap: 20px; font-size: 42px; font-weight: 700; letter-spacing: -0.02em; } ${PICKED}
    h1 { margin: 0; font-size: ${font}px; line-height: 1.32; letter-spacing: -0.025em; } p { margin: 0; color: #5a4d70; font-size: 28px; }</style>
    ${brand(72)}<h1>Your AI runs localhost.<br>You point at ${picked('production.')}</h1><p>Chrome extension for developers who code with AI</p>`, width, height, file);
  await wide(1200, 630, 88, 64, '../link-preview-1200x630.png');
  await wide(1400, 560, 92, 60, '../promo-marquee-1400x560.png');
} finally {
  await browser.close();
}
