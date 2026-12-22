// 고른 요소들로 복사본(마크다운 한 덩어리)을 만든다. 형식은 docs/plan.md 「복사 형식」.
(() => {
  const TEXT_LIMIT = 200;
  const HTML_LIMIT = 1500;
  const ANCESTOR_LEVELS = 4;
  const ANCESTOR_CLASSES = 6;
  const HEADINGS = 'h1, h2, h3';

  // 위에서부터 차례로 적용한다. 긴 숫자 규칙이 먼저 오면 앞의 모양들을 못 알아본다.
  const MASKS = [
    // 이메일. 주소창에서는 @ 가 %40 으로 보인다. logo@2x.png 같은 파일 이름은 둔다.
    [/[\w.+-]+(?:@|%40)(?!\d+x\.)[\w-]+(?:\.[\w-]+)*\.[a-z]{2,}/gi, '***@***'],
    // 주민등록번호
    [/(?<!\d)\d{6}-\d{7}(?!\d)/g, '******-*******'],
    // 카드번호
    [/(?<!\d)\d{4}([- ])\d{4}\1\d{4}\1\d{4}(?!\d)/g, '****-****-****-****'],
    // 미국 사회보장번호
    [/(?<!\d)\d{3}-\d{2}-\d{4}(?!\d)/g, '***-**-****'],
    // 사업자등록번호
    [/(?<!\d)\d{3}-\d{2}-\d{5}(?!\d)/g, '***-**-*****'],
    // 전화번호: 프랑스, 국가번호가 붙은 것, 한국·일본, 미국·캐나다
    [/(?<!\d)0\d(?:[. ]\d{2}){4}(?!\d)/g, '** ** ** ** **'],
    [/\+\d{1,3}(?:[-. ()]*\d){7,12}(?!\d)/g, '+** *** ****'],
    [/(?<!\d)(0\d{1,2})[-. ]\d{3,4}[-. ]\d{4}(?!\d)/g, '$1-****-****'],
    [/(?<!\d)(?:\(\d{3}\) ?|\d{3}[-. ])\d{3}[-. ]\d{4}(?!\d)/g, '***-***-****'],
    // 계좌번호처럼 길게 이어진 숫자. 97.5609756097% 같은 소수점 아래는 둔다.
    [/(?<!\d|\d\.)\d{8,}/g, '********'],
  ];

  function maskText(text) {
    return MASKS.reduce((result, [pattern, replacement]) => result.replace(pattern, replacement), text);
  }

  // 자르기 전에 먼저 가린다. 반대로 하면 잘린 전화번호가 규칙에 안 걸려 남는다.
  function clean(text, limit, mask) {
    const oneLine = text.replace(/\s+/g, ' ').trim();
    const masked = mask ? maskText(oneLine) : oneLine;
    return masked.length > limit ? `${masked.slice(0, limit)}…` : masked;
  }

  function visibleText(element) {
    // textarea 의 innerText 는 입력값이다. HTML 칸에서 가린 뒤 보여 준다.
    if (element.localName === 'textarea') return '';
    return element.innerText ?? element.textContent;
  }

  function nearestHeading(element) {
    // 웹 컴포넌트 안의 요소는 바깥 문서에서 컴포넌트가 놓인 자리를 기준으로 찾는다.
    let anchor = element;
    while (anchor.getRootNode().host) anchor = anchor.getRootNode().host;
    if (anchor.matches(HEADINGS)) return anchor.innerText;

    const headings = [...document.querySelectorAll(HEADINGS)].filter((heading) => heading.checkVisibility());
    const isBefore = (heading) => heading.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING;

    // 카드 제목보다 위에 있는 배지는 앞 카드가 아니라 자기 카드의 제목을 쓴다.
    for (let box = anchor; box; box = box.parentElement) {
      const inside = headings.filter((heading) => heading !== box && box.contains(heading));
      if (inside.some(isBefore)) break;
      if (inside.length && isRepeated(box, inside[0], headings)) return inside[0].innerText;
    }
    return headings.filter(isBefore).at(-1)?.innerText ?? '';
  }

  // 나란히 놓인 같은 태그가 같은 단계의 제목으로 시작하면 카드나 구역처럼 되풀이되는 묶음으로 본다.
  function isRepeated(box, title, headings) {
    return [...(box.parentElement?.children ?? [])].some(
      (other) =>
        other !== box &&
        other.localName === box.localName &&
        headings.find((heading) => other.contains(heading))?.localName === title.localName,
    );
  }

  function ancestors(element, parentOf) {
    const path = [];
    let parent = parentOf(element);
    while (parent && path.length < ANCESTOR_LEVELS) {
      path.push([parent.localName, ...[...parent.classList].slice(0, ANCESTOR_CLASSES)].join('.'));
      parent = parentOf(parent);
    }
    if (parent) path.push('…');
    return path.join(' > ');
  }

  function cleanHtml(element, mask) {
    // 빈 문서로 옮겨 복제한다. 지금 문서에서 복제하면 이미지를 다시 받거나 페이지 코드가 돌 수 있다.
    const copy = document.implementation.createHTMLDocument().importNode(element, true);
    const all = [copy, ...copy.querySelectorAll('*')];
    const inputValue = pick2codeText('copyInputValue');

    for (const node of all) {
      if (node.localName === 'svg') {
        // 도형은 버리고, 아이콘 이름이 들어 있는 title 과 use 만 남긴다.
        node.replaceChildren(...node.querySelectorAll('title, use'));
      }
      node.removeAttribute('srcset');
      for (const { name, value } of [...node.attributes]) {
        if (value.includes('data:')) node.setAttribute(name, value.replace(/data:[\w+.-]+\/[^"')\s]*/g, 'data:…'));
      }
      if (mask && node.localName === 'textarea' && node.textContent) node.textContent = inputValue;
      // 버튼의 value 는 입력값이 아니라 화면에 보이는 글자다.
      if (
        mask &&
        node.matches('input[value], textarea[value]') &&
        !['submit', 'button', 'reset'].includes(node.type)
      ) {
        node.setAttribute('value', inputValue);
      }
    }
    return copy.outerHTML;
  }

  globalThis.pick2codeBuildText = (elements, settings, { url, width, parentOf }) => {
    const t = globalThis.pick2codeText;
    const mask = settings.maskPersonalData;
    const repoPath = pick2codeRepoFor(settings, url);
    const none = t('copyNone');

    const header = [
      t('copyIntro'),
      // 이 사이트에 맞는 레포가 없으면 줄을 뺀다. 틀린 레포를 적는 것보다 낫다.
      ...(repoPath ? [`${t('copyRepo')}: ${repoPath} (${t('copyRepoNote')})`] : []),
      `${t('copyPage')}: ${mask ? maskText(url) : url}`,
      `${t('copyWidth')}: ${width}px`,
    ];
    const blocks = elements.map((element, index) =>
      [
        `[${index + 1}]`,
        `${t('copyText')}: ${clean(visibleText(element), TEXT_LIMIT, mask) || none}`,
        `${t('copyHeading')}: ${clean(nearestHeading(element), TEXT_LIMIT, mask) || none}`,
        `${t('copyAncestors')}: ${ancestors(element, parentOf) || none}`,
        `HTML: ${clean(cleanHtml(element, mask), HTML_LIMIT, mask)}`,
      ].join('\n'),
    );
    return `${[header.join('\n'), ...blocks].join('\n\n')}\n`;
  };
})();
