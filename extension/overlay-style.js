// 페이지 위에 그리는 테두리, 패널, 미리보기의 모양. 색은 options.css 와 같다.
globalThis.pick2codeOverlayStyle = `
  :host {
    --surface: #ffffff;
    --sunken: #f4f2f8;
    --line: #dcd7e6;
    --ink: #241b35;
    --muted: #675d7c;
    --mark: #d1006c;
    --mark-hover: #ad0059;
    --on-mark: #ffffff;
    --danger: #b3261e;
    --cjk: 'Malgun Gothic';
    --sans: 'Segoe UI Variable Text', 'Segoe UI', -apple-system, var(--cjk), system-ui, sans-serif;
    --mono: 'Cascadia Code', 'SF Mono', ui-monospace, Consolas, var(--cjk), monospace;
  }
  @media (prefers-color-scheme: dark) {
    :host {
      --surface: #2a2238;
      --sunken: #1d1729;
      --line: #463b59;
      --ink: #f5f2fa;
      --muted: #b6abc9;
      --mark: #ff6bb0;
      --mark-hover: #ff8fc4;
      --on-mark: #2b0418;
      --danger: #ffb4ab;
    }
  }

  /* 한중일 글자는 언어마다 맞는 글꼴이 다르다. */
  :host(:lang(ja)) {
    --cjk: 'Yu Gothic UI', 'Hiragino Sans';
  }
  :host(:lang(ko)) {
    --cjk: 'Malgun Gothic', 'Apple SD Gothic Neo';
  }
  :host(:lang(zh-CN)) {
    --cjk: 'Microsoft YaHei UI', 'PingFang SC';
  }
  :host(:lang(zh-TW)) {
    --cjk: 'Microsoft JhengHei UI', 'PingFang TC';
  }

  * {
    box-sizing: border-box;
    pointer-events: none;
  }

  /* 테두리와 번호표는 사이트 색과 상관없이 보여야 하므로 밝기 모드를 따르지 않는다. */
  .box {
    position: fixed;
    top: 0;
    left: 0;
    border: 2px solid #d1006c;
    border-radius: 3px;
    box-shadow: 0 0 0 1px rgb(255 255 255 / 0.75);
  }
  .box.hover {
    border-width: 1.5px;
    border-style: dashed;
    background: rgb(209 0 108 / 0.07);
  }
  .tag {
    position: fixed;
    top: 0;
    left: 0;
    min-width: 22px;
    height: 22px;
    padding: 0 7px;
    border-radius: 5px 5px 5px 0;
    background: #d1006c;
    color: #fff;
    font: 700 12px/22px var(--sans);
    font-variant-numeric: tabular-nums;
    text-align: center;
    white-space: nowrap;
  }
  .box.hover + .tag {
    background: #fff;
    color: #ad0059;
    box-shadow: inset 0 0 0 1.5px #d1006c;
    font-family: var(--mono);
    font-weight: 600;
  }

  .panel {
    position: fixed;
    right: 20px;
    bottom: 20px;
    width: min(372px, calc(100vw - 40px));
    border: 1px solid var(--line);
    border-radius: 14px;
    background: var(--surface);
    color: var(--ink);
    font: 14px/1.45 var(--sans);
    box-shadow:
      0 1px 2px rgb(36 27 53 / 0.12),
      0 16px 40px -8px rgb(36 27 53 / 0.35);
  }
  .panel.left {
    right: auto;
    left: 20px;
  }
  .panel-row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 60px;
    padding: 12px 12px 12px 16px;
  }
  .count {
    flex: 1;
    font-weight: 650;
    text-wrap: balance;
  }
  .help {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 16px;
    padding: 11px 16px 13px;
    border-top: 1px solid var(--line);
    color: var(--muted);
    font-size: 12.5px;
  }
  .hint {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }
  kbd {
    padding: 1px 6px 2px;
    border: 1px solid var(--line);
    border-bottom-width: 2px;
    border-radius: 5px;
    background: var(--sunken);
    color: var(--ink);
    font: 600 11.5px/1.4 var(--sans);
    white-space: nowrap;
  }

  .button {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: 8px;
    min-height: 36px;
    padding: 0 14px;
    border: 1px solid var(--line);
    border-radius: 8px;
    background: transparent;
    color: var(--ink);
    font: 650 14px/1.2 var(--sans);
    cursor: pointer;
  }
  .button:hover {
    background: var(--sunken);
  }
  .button.primary {
    border-color: transparent;
    background: var(--mark);
    color: var(--on-mark);
  }
  .button.primary:hover {
    background: var(--mark-hover);
  }
  .button kbd {
    border: 0;
    background: rgb(255 255 255 / 0.2);
    color: inherit;
  }
  .button:focus-visible,
  .preview-text:focus-visible {
    outline: 2px solid var(--mark);
    outline-offset: 2px;
  }

  .preview {
    width: min(760px, calc(100vw - 32px));
    max-height: calc(100vh - 32px);
    padding: 24px;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: var(--surface);
    color: var(--ink);
    font: 14px/1.5 var(--sans);
    box-shadow: 0 32px 80px -16px rgb(36 27 53 / 0.55);
    cursor: auto;
  }
  .preview:focus {
    outline: none;
  }
  .preview,
  .preview * {
    pointer-events: auto;
  }
  .preview::backdrop {
    background: rgb(36 27 53 / 0.45);
  }
  .preview-title {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.01em;
  }
  .preview-warning {
    margin-top: 12px;
    padding: 12px 14px;
    border: 2px solid var(--danger);
    border-radius: 10px;
    color: var(--danger);
    font-size: 17px;
    font-weight: 700;
    line-height: 1.4;
    overflow-wrap: anywhere;
  }
  .preview-warning + .preview-note {
    margin-top: 10px;
  }
  .preview-note {
    margin-top: 4px;
    color: var(--muted);
  }
  .preview-text {
    display: block;
    width: 100%;
    height: min(420px, 50vh);
    margin: 18px 0;
    padding: 14px 16px;
    border: 1px solid var(--line);
    border-radius: 10px;
    background: var(--sunken);
    color: var(--ink);
    font: 12.5px/1.65 var(--mono);
    resize: vertical;
    overscroll-behavior: contain;
  }
  .preview-text::selection {
    background: var(--mark);
    color: var(--on-mark);
  }
  .preview-actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
  }
  .preview-error {
    flex: 1;
    color: var(--danger);
    font-weight: 600;
  }
  [hidden] {
    display: none !important;
  }
`;
