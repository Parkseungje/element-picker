# Chrome Web Store listing (English, draft v3)

Numbers come from `marketing/benchmark.md`.

## Summary (≤132 chars)

```
For maintaining live web apps. Click what to fix on the real page and paste it into your AI coding agent to find the code.
```

Alternatives:
- D: `Click what to change on your live site and paste it into your AI coding agent. For developers who stopped running localhost.` (0.1.0)
- B: `Your AI runs localhost. You click what should change on production, with real data on screen, and paste it.`
- C: `Point at UI instead of describing it. Copies numbered elements with URL and HTML for your AI coding agent.`

## Description (plain text, paste as is)

```
For maintaining web apps that are already live.

A long customer name breaks a table. A label is wrong. A button is too small to tap. When you run a live service, you notice these on production, where the real data is. Pick2Code lets you click the problem right there and hand it to your AI coding tool.

It copies the page URL and the HTML of each element with a number. Paste that into your AI coding tool, and the AI uses those clues to find the file that renders each element in your repo.

Describing "the button on the right of the second card" often gets the wrong element edited. Starting a local server and navigating back to the same screen just to point at one button is slow. Pick2Code turns that into a few clicks.


When it helps most

• A problem shows up only with real data, and you don't want to recreate the same state locally.
• You don't know which file renders the screen, because someone else built it or you haven't touched it for months.
• Small fixes pile up, and you want to send several in one request.
• Someone asks for a change on a live page, and you need to show your AI which element they mean.

It also suits developers whose AI agent runs the branch, dev server and mock data. You stay on the live page and don't start a server yourself. It helps less when you build a new screen from scratch, because there is nothing to click yet.


How to use

1. In settings, enter your site address and the folder that holds its code. You do this once per site, up to 5 sites, and Pick2Code turns on once one site is set. The path goes into every copy made on that site, so your AI knows where to find the file and edit it. If frontend and backend are separate repos, enter the parent folder that holds both.
2. Turn on pick mode with the shortcut (default Alt+A) or the toolbar icon.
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

With this extension, we copied 33 elements drawn at random from public pages of four small web apps made by the developer of Pick2Code (Vue, React and Next.js). Claude Code found the right file and line for all 33. They included an icon with no text and elements whose markup appears on two screens.

This was one run on small projects, so results on yours may differ.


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
| storage | Save the language, the site addresses and repo paths you pair, and the masking setting |
| clipboardWrite | Copy the selected element info to the clipboard |

**Remote code:** No

**Data collected:** Website content (elements the user selects). Not sent off the device; written to the clipboard only.
**Privacy policy URL:** https://github.com/Parkseungje/element-picker/blob/main/PRIVACY.md
[NEED: re-check form field names at submission time]
