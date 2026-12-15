# Chrome Web Store listing (English, draft v1)

Based on `.agents/product-marketing.md` v2 and `marketing/benchmark.md`. `[Name]` until the name is decided.

## Summary (≤132 chars)

```
Click elements on a deployed or logged-in page and copy the URL and HTML so Claude Code can find the source file.
```

Alternatives:
- B: `Pick the buttons and text you want changed, right on your live site, and paste them into Claude Code.`
- C: `Point at UI instead of describing it. Copies numbered elements with URL and HTML for Claude Code.`

## Description (plain text, paste as is)

```
Pick what you want changed on the page and paste it into Claude Code. [Name] copies the page URL and the HTML of each element with a number, and Claude Code uses those clues to find the file that renders it in your repo.

Describing "the button on the right of the second card" often gets the wrong element edited. Tracing an element through DevTools to its component and file takes a few minutes each time. [Name] turns that into a few clicks.


How to use

1. Set your repo root once in settings. A parent folder that holds several repos is fine.
2. Turn on pick mode with the shortcut (default Alt+Shift+C) or the toolbar icon.
3. Click an element. Shift+click to add more; each gets a number badge (1, 2, 3). Press ↑ to widen the pick to the parent element.
4. Press Enter to preview exactly what will be copied, then copy.
5. Paste into Claude Code and ask, for example: "delete #1 and make #2 larger."

Clicks in pick mode never reach the page. Picking a "Pay" button does not pay.


Works on deployed and logged-in pages

Pick right where you spotted the problem, in production or staging. You don't need to start a dev server and navigate back to the same screen. It reads what is already rendered, so pages behind a login work the same way.

It does not rely on source maps or React dev mode. It sends visible text, classes, attributes and ancestors, and Claude Code searches your repo.


What gets copied

• Repo path, page URL, viewport width
• For each element: visible text, nearest heading, 4 ancestor levels, trimmed HTML

It is plain markdown, so other AI coding tools can read it too. File finding was measured with Claude Code.


Privacy

Everything stays on your device. It reads the current tab and writes to your clipboard. Nothing is sent to a server.

Four permissions: activeTab, scripting, storage, clipboardWrite. It runs only in the tab where you pressed the shortcut or icon, so Chrome shows no "read data on all websites" warning at install.

Before copying it masks phone numbers, email addresses, business registration numbers, runs of 8 or more digits, and values typed into inputs. Names and street addresses have no fixed format, so remove them in the preview.


Measured results

On one real web app in production (React + Tailwind), Claude Code found the right file and line for all 21 picked elements: 12 on public pages and 9 on a logged-in form. The set included text loaded from the server, icon-only buttons, and buttons that appear with the same text on several screens.

Compared with a careful written description of the same elements, it used about the same tokens. On the page with icon-only buttons and separate desktop and mobile components, it needed a third fewer searches and settled on one candidate every time.


Not supported yet

• Elements inside iframes (chat widgets, for example).
• Projects whose class names are hashed at build time (CSS Modules) or whose UI text lives in translation keys may see a lower hit rate.
• Data-heavy list and table screens have not been measured yet.
```

## Privacy tab

**Single purpose**
```
Copies the URL and HTML of page elements the user selects, so an AI coding tool can locate the matching source file.
```

**Permission justifications**
| Permission | Justification |
|---|---|
| activeTab | Show the picker only in the tab where the user pressed the shortcut or icon |
| scripting | Inject the picker script into that tab |
| storage | Save the repo path and masking settings |
| clipboardWrite | Copy the selected element info to the clipboard |

**Remote code:** No

**Data collected:** Website content (elements the user selects). Not sent off the device; written to the clipboard only.
[NEED: re-check form field names at submission time. Privacy policy URL required]
