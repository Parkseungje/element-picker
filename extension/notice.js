// 선택 모드를 켤 수 없을 때 아이콘 아래에 이유를 보여 준다. 종류는 주소의 # 뒤로 받는다.
async function start() {
  const { language } = await pick2codeLoadSettings();
  globalThis.pick2codeMessages = await pick2codeLoadMessages(language);
  document.documentElement.lang = language;

  const needsRepo = location.hash === '#repo';
  const button = document.getElementById('openSettings');
  document.getElementById('title').textContent = pick2codeText(needsRepo ? 'noticeRepoTitle' : 'noticeBlockedTitle');
  document.getElementById('body').textContent = pick2codeText(needsRepo ? 'noticeRepoBody' : 'noticeBlockedBody');
  button.textContent = pick2codeText('noticeOpenSettings');
  button.hidden = !needsRepo;
  button.addEventListener('click', async () => {
    await chrome.runtime.openOptionsPage();
    window.close();
  });
  if (needsRepo) button.focus();
}

start();
