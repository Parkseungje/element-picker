// 백그라운드, 설정 화면, 선택 스크립트가 같이 쓴다.

// 각 언어의 이름은 그 언어로 적는다. 파일은 locales/<코드>.json 이다.
globalThis.pick2codeLanguages = {
  en: 'English',
  'zh-CN': '简体中文',
  'zh-TW': '繁體中文',
  ja: '日本語',
  ko: '한국어',
  es: 'Español',
  'pt-BR': 'Português (Brasil)',
  fr: 'Français',
  de: 'Deutsch',
  it: 'Italiano',
  ru: 'Русский',
};

// 경로는 컴퓨터마다 다르므로 sync 가 아니라 local 에 둔다.
globalThis.pick2codeLoadSettings = () =>
  chrome.storage.local.get({ language: 'en', siteRepos: [], maskPersonalData: true });

globalThis.pick2codeSiteRepoLimit = 5;

// 'https://www.Example.com/shop/' 처럼 적어도 'example.com/shop' 으로 본다.
globalThis.pick2codeNormalizeSite = (site) =>
  site
    .trim()
    .toLowerCase()
    .replace(/^[a-z][a-z\d+.-]*:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[?#].*$/, '')
    .replace(/\/+$/, '');

// 사이트 주소와 레포 경로를 둘 다 적은 줄만 쓴다.
globalThis.pick2codeUsableSiteRepo = (rule) => Boolean(pick2codeNormalizeSite(rule.site) && rule.repoPath);

// 페이지 주소가 사이트 주소로 시작하면 그 사이트의 레포를 쓴다. 하위 도메인도 맞는 것으로 본다.
// 여러 개가 맞으면 더 길게 적은 쪽을 쓰고, 맞는 것이 없으면 빈 글자를 돌려준다.
globalThis.pick2codeRepoFor = ({ siteRepos }, url) => {
  let page;
  try {
    page = new URL(url);
  } catch {
    return '';
  }
  const pagePath = page.pathname.toLowerCase();
  let best = '';
  let found = '';
  for (const rule of siteRepos) {
    const site = pick2codeNormalizeSite(rule.site);
    if (!pick2codeUsableSiteRepo(rule)) continue;
    const slash = site.indexOf('/');
    const host = slash < 0 ? site : site.slice(0, slash);
    const path = slash < 0 ? '' : site.slice(slash);
    // 포트를 적지 않았으면 어느 포트든 맞는다.
    const pageHost = (host.includes(':') ? page.host : page.hostname).replace(/^www\./, '');
    const hostMatches = pageHost === host || pageHost.endsWith(`.${host}`);
    const pathMatches = !path || pagePath === path || pagePath.startsWith(`${path}/`);
    if (hostMatches && pathMatches && site.length > best.length) {
      best = site;
      found = rule.repoPath;
    }
  }
  return found;
};

// chrome.i18n 은 브라우저 언어를 따라가고 바꿀 수 없어서 문구를 직접 읽는다.
globalThis.pick2codeLoadMessages = async (language) => {
  const response = await fetch(chrome.runtime.getURL(`locales/${language}.json`));
  return { ...(await response.json()), language };
};

globalThis.pick2codeText = (key, value = '') => globalThis.pick2codeMessages[key].replace('$1', () => value);
