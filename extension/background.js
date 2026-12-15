importScripts('settings.js');

// 아이콘 클릭과 단축키(_execute_action)가 모두 여기로 온다.
// 이때 activeTab 권한이 생겨 지금 탭에만 스크립트를 넣을 수 있다.
chrome.action.onClicked.addListener(async (tab) => {
  const { language } = await pick2codeLoadSettings();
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
  }
});
