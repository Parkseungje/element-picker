const form = document.getElementById('form');
const language = document.getElementById('language');
const siteReposRequired = document.getElementById('siteReposRequired');
const siteRepos = document.getElementById('siteRepos');
const addSite = document.getElementById('addSite');
const siteRow = document.getElementById('siteRow');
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
    // 한쪽만 적은 줄도 둔다. 다시 열었을 때 적던 것이 남아 있어야 한다.
    siteRepos: [...siteRepos.children]
      .map((row) => ({
        site: row.querySelector('.siteAddress').value.trim(),
        repoPath: row.querySelector('.siteRepo').value.trim(),
      }))
      .filter((rule) => rule.site || rule.repoPath),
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
  labelSiteRows();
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
  const settings = currentSettings();
  // 다 적은 줄이 없으면 입력칸의 예시 값으로 보여 준다.
  const rule = settings.siteRepos.find(pick2codeUsableSiteRepo) ?? { site: 'shop.example.com', repoPath: '~/projects/shop' };
  const text = pick2codeBuildText([...page.querySelectorAll('.pick > *')], { ...settings, siteRepos: [rule] }, {
    url: `https://${pick2codeNormalizeSite(rule.site)}/checkout`,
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

function addSiteRow({ site = '', repoPath: path = '' } = {}) {
  const row = siteRow.content.firstElementChild.cloneNode(true);
  row.querySelector('.siteAddress').value = site;
  row.querySelector('.siteRepo').value = path;
  siteRepos.append(row);
  return row;
}

// 줄 수가 바뀔 때마다 부른다. 줄은 하나 이상, pick2codeSiteRepoLimit 개 이하로 둔다.
function labelSiteRows() {
  if (!siteRepos.children.length) addSiteRow();
  for (const row of siteRepos.children) {
    row.querySelector('.siteAddress').ariaLabel = pick2codeText('siteAddress');
    row.querySelector('.siteRepo').ariaLabel = pick2codeText('repoPathLabel');
    row.querySelector('.remove').ariaLabel = pick2codeText('siteRemove');
  }
  addSite.hidden = siteRepos.children.length >= pick2codeSiteRepoLimit;
}

// 다 적은 줄이 하나라도 있으면 꼭 적으라는 안내를 숨긴다.
function showRequired({ siteRepos: rules }) {
  siteReposRequired.hidden = rules.some(pick2codeUsableSiteRepo);
}

let statusTimer;

async function save() {
  clearTimeout(statusTimer);
  const settings = currentSettings();
  showRequired(settings);
  try {
    await chrome.storage.local.set(settings);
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

addSite.addEventListener('click', () => {
  const row = addSiteRow();
  labelSiteRows();
  row.querySelector('.siteAddress').focus();
});

siteRepos.addEventListener('click', async (event) => {
  const row = event.target.closest('.remove')?.parentElement;
  if (!row) return;
  // 지운 줄에 있던 포커스가 사라지지 않게 옆 줄이나 추가 버튼으로 옮긴다.
  const next = row.nextElementSibling ?? row.previousElementSibling;
  row.remove();
  labelSiteRows();
  (next?.querySelector('.siteAddress') ?? siteRepos.querySelector('.siteAddress')).focus();
  renderDemo({ highlight: true });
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
  for (const rule of settings.siteRepos.slice(0, pick2codeSiteRepoLimit)) addSiteRow(rule);
  showRequired(settings);
  maskPersonalData.checked = settings.maskPersonalData;
  await applyLanguage();
  // 숨겨진 화면에서는 글자를 읽을 수 없으므로 먼저 보이게 한다.
  document.documentElement.dataset.ready = '';
  renderDemo({ highlight: false });
  if (!siteReposRequired.hidden) siteRepos.querySelector('.siteAddress').focus();
}

start();
