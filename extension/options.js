const form = document.getElementById('form');
const language = document.getElementById('language');
const repoPath = document.getElementById('repoPath');
const maskPersonalData = document.getElementById('maskPersonalData');
const status = document.getElementById('status');
const shortcut = document.getElementById('shortcut');
const page = document.getElementById('page');
const output = document.getElementById('output');

for (const [code, name] of Object.entries(pick2codeLanguages)) {
  const option = new Option(name, code);
  option.lang = code;
  language.add(option);
}

function currentSettings() {
  return {
    language: language.value,
    repoPath: repoPath.value.trim(),
    maskPersonalData: maskPersonalData.checked,
  };
}

async function applyLanguage() {
  const code = language.value;
  const messages = await pick2codeLoadMessages(code);
  // 읽는 사이에 다른 언어를 골랐으면 늦게 온 쪽은 버린다.
  if (code !== language.value) return;
  globalThis.pick2codeMessages = messages;
  document.documentElement.lang = code;
  document.title = `Pick2Code · ${pick2codeText('optionsTitle')}`;
  for (const element of document.querySelectorAll('[data-text]')) {
    element.textContent = pick2codeText(element.dataset.text);
  }
  // 예시의 HTML 에 그대로 나오는 요소라 data-text 를 붙이지 않는다.
  page.querySelector('.btn').textContent = pick2codeText('demoButton');
  await renderShortcut();
}

async function renderShortcut() {
  // 다른 확장이 같은 키를 먼저 쓰고 있으면 크롬이 비워 둔다.
  const commands = await chrome.commands.getAll();
  const keys = commands.find(({ name }) => name === '_execute_action')?.shortcut;
  if (!keys) {
    shortcut.textContent = pick2codeText('shortcutNone');
    return;
  }
  // 맥은 ⌥A 처럼 + 없이 온다.
  shortcut.replaceChildren(
    ...(keys.includes('+') ? keys.split('+') : [...keys]).map((key) => {
      const kbd = document.createElement('kbd');
      kbd.textContent = key;
      return kbd;
    }),
  );
}

// 실제로 복사할 때와 같은 코드로 예시를 만들고, 바뀐 줄을 잠깐 표시한다.
function renderDemo({ highlight }) {
  const text = pick2codeBuildText([...page.querySelectorAll('.pick > *')], currentSettings(), {
    url: 'https://shop.example.com/checkout',
    width: 1440,
    // 테두리를 그리려고 감싼 .pick 은 건너뛴다.
    parentOf: (element) => (element === page ? null : element.parentElement.closest('div:not(.pick)')),
  });
  const before = [...output.children].map((line) => line.textContent);
  output.replaceChildren(
    ...text.trimEnd().split('\n').map((content, index) => {
      const line = document.createElement('div');
      line.textContent = content;
      if (highlight && before[index] !== content) line.className = 'changed';
      return line;
    }),
  );
}

let statusTimer;

async function save() {
  clearTimeout(statusTimer);
  try {
    await chrome.storage.local.set(currentSettings());
    status.className = '';
    status.textContent = pick2codeText('saved');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      status.textContent = '';
    }, 2000);
  } catch (error) {
    console.error(error);
    status.className = 'error';
    status.textContent = pick2codeText('saveFailed');
  }
}

form.addEventListener('submit', (event) => event.preventDefault());

form.addEventListener('input', async (event) => {
  if (event.target === language) await applyLanguage();
  renderDemo({ highlight: event.target !== language });
  await save();
});

document.getElementById('changeShortcut').addEventListener('click', () => {
  chrome.tabs.create({ url: 'chrome://extensions/shortcuts' });
});

// 단축키를 바꾸고 이 탭으로 돌아오면 새 값을 보여 준다.
window.addEventListener('focus', () => {
  if (globalThis.pick2codeMessages) renderShortcut();
});

async function start() {
  const settings = await pick2codeLoadSettings();
  language.value = settings.language;
  repoPath.value = settings.repoPath;
  maskPersonalData.checked = settings.maskPersonalData;
  await applyLanguage();
  // 숨겨진 화면에서는 글자를 읽을 수 없으므로 먼저 보이게 한다.
  document.documentElement.dataset.ready = '';
  renderDemo({ highlight: false });
  if (!settings.repoPath) repoPath.focus();
}

start();
