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
  chrome.storage.local.get({ language: 'en', repoPath: '', maskPersonalData: true });

// chrome.i18n 은 브라우저 언어를 따라가고 바꿀 수 없어서 문구를 직접 읽는다.
globalThis.pick2codeLoadMessages = async (language) => {
  const response = await fetch(chrome.runtime.getURL(`locales/${language}.json`));
  return { ...(await response.json()), language };
};

globalThis.pick2codeText = (key, value = '') => globalThis.pick2codeMessages[key].replace('$1', () => value);
