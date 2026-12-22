importScripts('settings.js');

// 확장을 삭제하면 크롬이 이 설문을 새 탭으로 연다. 주소에 사용자 정보를 붙이지 않는다.
chrome.runtime.onInstalled.addListener(() => {
  chrome.runtime.setUninstallURL(
    'https://docs.google.com/forms/d/e/1FAIpQLSdsZvPQvvLVHLjEO_Ps9RpgNqHYClljxkNhJvNS0vws6V2LrQ/viewform?hl=en',
  );
});

// 아이콘 아래에 안내를 띄운다. 알림 권한이 필요 없고, 크롬이 스크립트를 막는 페이지에서도 보인다.
// openPopup 은 크롬 127부터 쓸 수 있고 창이 뒤에 있으면 실패한다. 띄웠는지를 돌려준다.
async function showNotice(tab, kind) {
  try {
    await chrome.action.setPopup({ tabId: tab.id, popup: `notice.html#${kind}` });
    await chrome.action.openPopup({ windowId: tab.windowId });
    return true;
  } catch (error) {
    console.warn('Pick2Code:', error.message);
    return false;
  } finally {
    // 남겨 두면 다음 클릭이 onClicked 로 오지 않는다.
    await chrome.action.setPopup({ tabId: tab.id, popup: '' });
  }
}

// 아이콘 클릭과 단축키(_execute_action)가 모두 여기로 온다.
// 이때 activeTab 권한이 생겨 지금 탭에만 스크립트를 넣을 수 있다.
chrome.action.onClicked.addListener(async (tab) => {
  const settings = await pick2codeLoadSettings();
  const { language } = settings;
  // 사이트별 레포를 하나도 적지 않았으면 켜지 않는다. 적어 둔 사이트가 아니어도 켜지고, 그때는 미리보기가 알린다.
  if (!settings.siteRepos.some(pick2codeUsableSiteRepo)) {
    if (!(await showNotice(tab, 'repo'))) await chrome.runtime.openOptionsPage();
    return;
  }
  const messages = await pick2codeLoadMessages(language);
  const target = { tabId: tab.id };
  try {
    await chrome.scripting.executeScript({
      target,
      func: (value) => {
        globalThis.pick2codeMessages = value;
      },
      args: [messages],
    });
    await chrome.scripting.executeScript({
      target,
      files: ['settings.js', 'copy-text.js', 'overlay-style.js', 'content.js'],
    });
    await chrome.action.setBadgeText({ ...target, text: '' });
    await chrome.action.setTitle({ ...target, title: 'Pick2Code' });
  } catch (error) {
    // chrome:// 페이지, 웹스토어, 접속에 실패한 페이지처럼 크롬이 스크립트를 막는 곳
    console.warn('Pick2Code:', error.message);
    await chrome.action.setBadgeText({ ...target, text: '!' });
    await chrome.action.setTitle({ ...target, title: messages.blockedPage.replace('$1', () => error.message) });
    await showNotice(tab, 'blocked');
  }
});
