# Chrome Web Store listing (English, draft v2)

Numbers come from `marketing/benchmark.md`.

## Summary (≤132 chars)

```
Click what to change on your live site and paste it into your AI coding agent. For developers who stopped running localhost.
```

Alternatives:
- B: `Your AI runs localhost. You click what should change on production, with real data on screen, and paste it.`
- C: `Point at UI instead of describing it. Copies numbered elements with URL and HTML for your AI coding agent.`

## Description (plain text, paste as is)

```
For developers whose AI agent runs the dev server.

Your coding agent creates the branch, starts the server with mock data and checks its own work. The screen you look at is production, with real data in it. Pick2Code lets you click what should change there and hand it to your AI.

It copies the page URL and the HTML of each element with a number. Paste that into your AI coding tool, and the AI uses those clues to find the file that renders each element in your repo.

Describing "the button on the right of the second card" often gets the wrong element edited. Starting a local server and navigating back to the same screen just to point at one button is slow. Pick2Code turns that into a few clicks.


How to use

1. In settings, enter the folder that holds your code. You do this once. The path goes into every copy, so your AI knows where to find the file and edit it. If frontend and backend are separate repos, enter the parent folder that holds both.
2. Turn on pick mode with the shortcut (default Alt+Shift+E) or the toolbar icon.
3. Click an element. Shift+click to add more; each gets a number badge (1, 2, 3). Press ↑ to select the outer element and ↓ to go back to an inner one.
4. Press Ctrl+C (⌘C on Mac) to preview exactly what will be copied, then press it again to copy.
5. Paste into your AI coding tool and ask, for example: "delete #1 and make #2 larger."

Clicks in pick mode never reach the page. Picking a "Pay" button does not pay.


Pick where the real data is

Long names, empty lists and odd values often show up only with real data. Pick them right where you spot them, with no need to recreate the same state locally. Pick2Code reads what is already rendered, so pages behind a login work the same way.

It only reads your production site. Your AI edits the code in your repo, and you deploy the way you always do.

It does not rely on source maps or React dev mode. It copies visible text, classes, attributes and ancestors, and your AI searches the repo.


What gets copied

• Repo path, page URL, viewport width
• For each element: visible text, nearest heading, 4 ancestor levels, trimmed HTML

Which AI tools

The copy is plain markdown, so you can paste it into Claude Code, Codex, Cursor or another AI coding tool that reads your repo. So far, file-finding accuracy has been measured with Claude Code only.


Privacy

Everything stays on your device. It reads the current tab and writes to your clipboard. Nothing you pick is sent to a server. If you remove the extension, an optional two-question survey opens.

Four permissions: activeTab, scripting, storage, clipboardWrite. It runs only in the tab where you pressed the shortcut or icon, so Chrome shows no "read data on all websites" warning at install.

Before copying it masks phone numbers, email addresses, ID and card numbers, runs of 8 or more digits, and values typed into inputs. Names and street addresses have no fixed format, so remove them in the preview.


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
| storage | Save the language, repo path and masking settings |
| clipboardWrite | Copy the selected element info to the clipboard |

**Remote code:** No

**Data collected:** Website content (elements the user selects). Not sent off the device; written to the clipboard only.
**Privacy policy URL:** https://github.com/Parkseungje/element-picker/blob/main/PRIVACY.md
[NEED: re-check form field names at submission time]
