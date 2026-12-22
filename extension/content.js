// 단축키를 누를 때마다 다시 주입된다. 켜져 있으면 끄고, 꺼져 있으면 켠다.
(() => {
  if (globalThis.pick2codeStop) {
    globalThis.pick2codeStop();
    return;
  }

  const t = globalThis.pick2codeText;

  let selected = [];
  // ↑ 로 올라온 길. ↓ 를 누르면 이 길로 되돌아간다.
  const cameFrom = new WeakMap();
  let hovered = null;
  let pointer = null;
  let frame = 0;

  // ---- 화면에 그리는 것 ----

  // 화면 전체를 덮는 투명한 막이다. 클릭이 막에 떨어지므로 페이지의 버튼에는 닿지 않는다.
  // popover 로 띄워야 페이지가 연 모달(dialog)보다 위에 그려진다.
  const host = document.createElement('pick2code-overlay');
  host.popover = 'manual';
  host.lang = t('language');
  host.style.cssText = `
    all: initial;
    position: fixed;
    inset: 0;
    width: 100vw;
    height: 100vh;
    z-index: 2147483647;
    cursor: crosshair;
  `;
  const shadow = host.attachShadow({ mode: 'closed' });

  const style = document.createElement('style');
  style.textContent = pick2codeOverlayStyle;

  function createDiv(className) {
    const div = document.createElement('div');
    div.className = className;
    return div;
  }

  const marks = createDiv('marks');
  const hoverBox = createDiv('box hover');
  const hoverTag = createDiv('tag');
  const panel = createDiv('panel');
  const count = createDiv('count');
  const help = createDiv('help');
  count.setAttribute('role', 'status');
  const copyKey = navigator.platform.startsWith('Mac') ? '⌘C' : 'Ctrl+C';

  function createKey(text) {
    const key = document.createElement('kbd');
    key.textContent = text;
    return key;
  }

  function createHint(keys, message) {
    const hint = createDiv('hint');
    hint.append(...keys.map(createKey), t(message));
    return hint;
  }

  // 지금 쓸 수 있는 조작만 보여 준다.
  const pickHint = createHint([t('keyClick')], 'hintPick');
  const addHint = createHint([t('keyShiftClick')], 'hintAdd');
  const moveHint = createHint(['↑', '↓'], 'hintMove');
  help.append(pickHint, addHint, moveHint, createHint(['Esc'], 'hintExit'));

  function createButton(className, message, value) {
    const button = document.createElement('button');
    button.className = `button ${className}`;
    button.textContent = t(message);
    button.value = value;
    return button;
  }

  const copyButton = createButton('primary', 'copyButton', 'open');
  copyButton.append(createKey(copyKey));
  const panelRow = createDiv('panel-row');
  panelRow.append(count, copyButton);
  panel.append(panelRow, help);

  // 모달로 띄워야 페이지가 연 모달 위에서도 누르고 고칠 수 있다.
  const preview = document.createElement('dialog');
  preview.className = 'preview';
  preview.tabIndex = -1;
  const previewForm = document.createElement('form');
  previewForm.method = 'dialog';
  const previewTitle = createDiv('preview-title');
  previewTitle.textContent = t('previewTitle');
  previewTitle.id = 'title';
  preview.setAttribute('aria-labelledby', 'title');
  const previewWarning = createDiv('preview-warning');
  const previewNote = createDiv('preview-note');
  const previewText = document.createElement('textarea');
  previewText.className = 'preview-text';
  previewText.spellcheck = false;
  previewText.setAttribute('aria-labelledby', 'title');
  const previewError = createDiv('preview-error');
  previewError.setAttribute('role', 'alert');
  const previewCopy = createButton('primary', 'copyButton', 'copy');
  previewCopy.append(createKey(copyKey));
  const previewActions = createDiv('preview-actions');
  previewActions.append(previewError, createButton('', 'previewBack', 'back'), previewCopy);
  previewForm.append(previewTitle, previewWarning, previewNote, previewText, previewActions);
  preview.append(previewForm);

  shadow.append(style, marks, hoverBox, hoverTag, panel, preview);

  function placeBox(box, tag, rect) {
    box.style.transform = `translate(${rect.left}px, ${rect.top}px)`;
    box.style.width = `${rect.width}px`;
    box.style.height = `${rect.height}px`;
    // 요소 왼쪽 위에 붙이되, 요소가 화면 끝에 걸쳐도 이름표는 보이게 한다.
    const left = Math.min(Math.max(rect.left, 0), innerWidth - tag.offsetWidth);
    const top = Math.max(rect.top - tag.offsetHeight, 0);
    tag.style.transform = `translate(${left}px, ${top}px)`;
  }

  // 고른 것이 바뀌면 테두리와 배지를 다시 만든다.
  function renderSelection() {
    marks.replaceChildren(
      ...selected.flatMap((_, index) => {
        const badge = createDiv('tag');
        badge.textContent = index + 1;
        return [createDiv('box'), badge];
      }),
    );
    count.textContent = selected.length
      ? t('pickedCount', selected.length)
      : t('pickedNone');
    copyButton.hidden = !selected.length;
    pickHint.hidden = selected.length > 0;
    addHint.hidden = !selected.length;
    moveHint.hidden = !selected.length;
  }

  // 스크롤이나 레이아웃이 바뀌어도 따라가도록 매 프레임 위치를 맞춘다.
  function updatePositions() {
    // 페이지가 다시 그려지면서 사라진 요소는 선택에서 뺀다.
    if (selected.some((element) => !element.isConnected)) {
      selected = selected.filter((element) => element.isConnected);
      renderSelection();
    }
    selected.forEach((element, index) => {
      placeBox(marks.children[index * 2], marks.children[index * 2 + 1], element.getBoundingClientRect());
    });

    // 이미 고른 요소에는 번호 배지만 보인다.
    const showHover = Boolean(hovered?.isConnected) && !selected.includes(hovered);
    hoverBox.hidden = !showHover;
    hoverTag.hidden = !showHover;
    if (showHover) {
      hoverTag.textContent = hovered.localName;
      placeBox(hoverBox, hoverTag, hovered.getBoundingClientRect());
    }
    frame = requestAnimationFrame(updatePositions);
  }

  // ---- 요소 찾기 ----

  function elementAt(x, y) {
    let element = document.elementsFromPoint(x, y).find((candidate) => candidate !== host);
    // 웹 컴포넌트 안쪽까지 들어간다.
    while (element?.shadowRoot) {
      const root = element.shadowRoot;
      // 결과에 바깥 요소와 우리 막도 섞여 나오므로, 이 안에 있는 것만 고른다.
      const inner = root.elementsFromPoint(x, y).find((candidate) => candidate.getRootNode() === root);
      if (!inner) break;
      element = inner;
    }
    if (!element || element === document.documentElement) return null;
    // 아이콘은 path 같은 조각이 아니라 svg 하나로 고른다.
    while (element.ownerSVGElement) element = element.ownerSVGElement;
    return element;
  }

  function parentOf(element) {
    if (element === document.body) return null;
    return element.parentElement ?? element.getRootNode().host ?? null;
  }

  function childOf(element) {
    const previous = cameFrom.get(element);
    if (previous?.isConnected && parentOf(previous) === element) return previous;
    // 아이콘은 svg 하나로 다루므로 안쪽 도형으로 들어가지 않는다.
    if (element.localName === 'svg') return null;
    const children = [...(element.shadowRoot ?? element).children];
    return (
      children.find((child) => {
        const { width, height } = child.getBoundingClientRect();
        return width > 0 && height > 0 && child.checkVisibility();
      }) ?? null
    );
  }

  function scrollableAt(x, y) {
    for (let element = elementAt(x, y); element && element !== document.body; element = parentOf(element)) {
      const { overflowX, overflowY } = getComputedStyle(element);
      const scrollsY = element.scrollHeight > element.clientHeight && /auto|scroll/.test(overflowY);
      const scrollsX = element.scrollWidth > element.clientWidth && /auto|scroll/.test(overflowX);
      if (scrollsY || scrollsX) return element;
    }
    return null;
  }

  // ---- 선택 ----

  function pick(element, addToSelection) {
    if (selected.includes(element)) {
      selected = selected.filter((other) => other !== element);
    } else {
      selected = addToSelection ? [...selected, element] : [element];
    }
    renderSelection();
  }

  function replaceLast(element) {
    selected = [...selected.slice(0, -1).filter((other) => other !== element), element];
    renderSelection();
  }

  // 마지막에 고른 요소를 바깥이나 안쪽 요소로 바꾼다. 클릭이 원하는 요소에서 빗나갔을 때 쓴다.
  function moveOut() {
    const last = selected.at(-1);
    const parent = parentOf(last);
    if (!parent) return;
    cameFrom.set(parent, last);
    replaceLast(parent);
  }

  function moveIn() {
    const child = childOf(selected.at(-1));
    if (child) replaceLast(child);
  }

  // ---- 복사 ----

  async function openPreview() {
    if (!selected.length) return;
    try {
      const settings = await pick2codeLoadSettings();
      if (preview.open || !host.isConnected) return;
      previewText.value = pick2codeBuildText(selected, settings, {
        url: location.href,
        width: innerWidth,
        parentOf,
      });
      // 적어 둔 사이트가 아니면 복사본에 레포 줄이 없다는 것을 알린다.
      previewWarning.hidden = Boolean(pick2codeRepoFor(settings, location.href));
      previewWarning.textContent = t('previewNoRepo', location.host);
      previewNote.textContent = t(
        settings.maskPersonalData ? 'previewMasked' : 'previewUnmasked',
      );
      previewError.textContent = '';
      preview.showModal();
      // 입력칸이나 버튼에 포커스를 두면 Enter 로 글이 바뀌거나 창이 닫힌다.
      preview.focus();
      previewText.setSelectionRange(0, 0);
      previewText.scrollTop = 0;
    } catch (error) {
      console.error('Pick2Code:', error);
      count.textContent = t('previewFailed');
    }
  }

  async function writeClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // http 페이지에는 navigator.clipboard 가 없다.
      previewText.select();
      return document.execCommand('copy');
    }
  }

  async function copyPreview() {
    if (await writeClipboard(previewText.value)) {
      stop();
      showCopied();
    } else {
      previewError.textContent = t('copyFailed');
    }
  }

  // 버튼의 submit 은 Shadow DOM 밖으로 나가지 않아 페이지가 알 수 없다.
  previewForm.addEventListener('submit', (event) => {
    if (event.submitter?.value !== 'copy') return;
    event.preventDefault();
    copyPreview();
  });

  // 선택 모드는 이미 꺼졌고, 안내만 잠깐 남긴다.
  function showCopied() {
    host.style.pointerEvents = 'none';
    marks.replaceChildren();
    hoverBox.hidden = true;
    hoverTag.hidden = true;
    copyButton.hidden = true;
    help.hidden = true;
    document.documentElement.append(host);
    host.showPopover();
    count.textContent = t('copied');
    setTimeout(() => host.remove(), 1800);
  }

  // ---- 이벤트 ----

  function block(event) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }

  // 막이 있어도 이벤트는 window·document 까지 올라간다.
  // "바깥을 누르면 닫기" 같은 페이지 코드가 반응하지 않게 막는다.
  function onPointerEvent(event) {
    // 페이지 코드가 스스로 만든 클릭은 사용자의 선택이 아니다.
    if (!event.isTrusted || preview.open) return;
    block(event);
    if (event.type !== 'click' || event.button !== 0) return;
    // 페이지 모달이 열려 있으면 안내의 버튼이 클릭을 못 받으므로 좌표로 판단한다.
    if (isInside(copyButton, event)) {
      openPreview();
      return;
    }
    const element = elementAt(event.clientX, event.clientY);
    if (element) pick(element, event.shiftKey);
  }

  function isInside(element, { clientX: x, clientY: y }) {
    const rect = element.getBoundingClientRect();
    return x >= rect.left && x < rect.right && y >= rect.top && y < rect.bottom;
  }

  function updateHover() {
    hovered = pointer && elementAt(pointer.x, pointer.y);
  }

  function onPointerMove(event) {
    if (preview.open) return;
    pointer = { x: event.clientX, y: event.clientY };
    updateHover();
    // 고르기 전에는 안내가 요소를 가리지 않게 반대쪽으로 비킨다.
    // 고른 뒤에는 복사 버튼을 누를 수 있어야 하므로 그대로 둔다.
    if (!selected.length && isInside(panel, event)) panel.classList.toggle('left');
  }

  function onPointerLeave(event) {
    if (event.relatedTarget) return;
    pointer = null;
    hovered = null;
  }

  // 막 위에서는 페이지 전체만 스크롤되므로, 안쪽 스크롤 영역은 직접 움직인다.
  function onWheel(event) {
    if (event.ctrlKey || preview.open) return;
    const target = scrollableAt(event.clientX, event.clientY);
    if (!target) return;
    const before = [target.scrollLeft, target.scrollTop];
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : 1;
    const [x, y] = event.shiftKey && !event.deltaX ? [event.deltaY, 0] : [event.deltaX, event.deltaY];
    target.scrollBy({ left: x * unit, top: y * unit, behavior: 'instant' });
    // 끝까지 스크롤됐으면 평소처럼 페이지가 움직이게 둔다.
    if (before[0] !== target.scrollLeft || before[1] !== target.scrollTop) event.preventDefault();
  }

  // Enter·Space 는 포커스된 페이지 버튼을 누르므로 막는다.
  const BLOCKED_KEYS = ['Escape', 'Enter', ' '];
  const MOVE_KEYS = { ArrowUp: moveOut, ArrowDown: moveIn };

  function isCopyKey(event) {
    // 맥에서 한글 입력 상태면 c 대신 ㅊ 으로 들어온다.
    const isC = ['c', 'C', 'ㅊ'].includes(event.key);
    return isC && (event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey;
  }

  function onKey(event) {
    if (!event.isTrusted || preview.open) return;
    // 고른 것이 없으면 글자 복사와 화살표 스크롤은 평소처럼 되게 둔다.
    const isCopy = isCopyKey(event) && selected.length > 0;
    const move = selected.length > 0 && Object.hasOwn(MOVE_KEYS, event.key) ? MOVE_KEYS[event.key] : null;
    if (!isCopy && !move && !BLOCKED_KEYS.includes(event.key)) return;
    block(event);
    if (event.type !== 'keydown') return;
    // 키를 누르고 있을 때 미리보기가 닫히자마자 선택 모드까지 꺼지지 않게 한다.
    if (event.key === 'Escape' && !event.repeat) stop();
    move?.();
    if (isCopy && !event.repeat) openPreview();
  }

  // 미리보기에서 누르고 쓰는 일을 페이지가 듣지 못하게 한다.
  // 기본 동작은 막지 않으므로 글자 입력과 버튼은 그대로 동작한다.
  function onPreviewEvent(event) {
    if (!preview.open || !event.isTrusted) return;
    event.stopImmediatePropagation();
    if (event.type !== 'keydown' || !isCopyKey(event)) return;
    // 글자 일부를 골라 둔 상태면 그 부분만 복사하는 평소 동작을 둔다.
    const hasTextSelection =
      shadow.activeElement === previewText && previewText.selectionStart !== previewText.selectionEnd;
    if (hasTextSelection) return;
    event.preventDefault();
    // 키를 누른 채로 미리보기가 열리면 확인할 틈 없이 복사되므로 막는다.
    if (!event.repeat) copyPreview();
  }

  const POINTER_EVENTS = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick', 'auxclick'];
  const PREVIEW_EVENTS = [
    ...POINTER_EVENTS,
    ...['keydown', 'keypress', 'keyup', 'beforeinput', 'input', 'wheel', 'contextmenu'],
    ...['copy', 'cut', 'paste', 'focusin', 'focusout'],
    ...['compositionstart', 'compositionupdate', 'compositionend'],
  ];

  const listeners = [
    ...PREVIEW_EVENTS.map((type) => [type, onPreviewEvent]),
    ...POINTER_EVENTS.map((type) => [type, onPointerEvent]),
    ['pointermove', onPointerMove],
    ['pointerout', onPointerLeave],
    ['scroll', updateHover],
    ['wheel', onWheel],
    ['keydown', onKey],
    ['keyup', onKey],
  ];
  const LISTENER_OPTIONS = { capture: true, passive: false };

  function stop() {
    cancelAnimationFrame(frame);
    if (preview.open) preview.close();
    for (const [type, listener] of listeners) window.removeEventListener(type, listener, LISTENER_OPTIONS);
    host.remove();
    delete globalThis.pick2codeStop;
  }

  for (const [type, listener] of listeners) window.addEventListener(type, listener, LISTENER_OPTIONS);
  document.documentElement.append(host);
  host.showPopover();
  renderSelection();
  updatePositions();
  globalThis.pick2codeStop = stop;
})();
