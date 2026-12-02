# Advent of Code 2026 in JavaScript 🎄

[Advent of Code](https://adventofcode.com/2026) is a set of programming puzzles: one a day
from December 1st to 12th, each in two parts. Solve a part, get a ⭐. The first few days are
the easiest, and they ramp up from there. There's no deadline, so if one gets too hard, it's
fine to come back to it later.

This project downloads your puzzle input and sets up the files for each day, so you can
jump straight into writing the solution.

## Setup

You'll need [Node.js](https://nodejs.org) (the LTS version, v26 or newer), a code editor like
[VS Code](https://code.visualstudio.com), and an Advent of Code account.

**1. Install the dependencies.** From this folder, run:

```
npm install
```

<details>
<summary><b>Windows:</b> <code>running scripts is disabled on this system</code> error?</summary>

PowerShell blocks npm by default on some computers. Run this once, then reopen your terminal:

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Or use `npm.cmd` instead of `npm` (for example `npm.cmd run day 1`).

</details>

**2. Add your session cookie.** Everyone gets different puzzle input, so the project needs
your Advent of Code session cookie to download yours. A cookie is a little piece of data your
browser stores for a website. This one is how Advent of Code knows you're logged in.

1. Log in at [adventofcode.com](https://adventofcode.com/2026) in Chrome or Edge.
2. Open the developer tools: **F12** or **Ctrl + Shift + I** on Windows,
   **Cmd + Option + I** on Mac.
3. Click the **Application** tab at the top of the developer tools. If you don't see it, it may
   be hidden behind the **»** button.
4. In the left sidebar, find **Storage → Cookies** and click **https://adventofcode.com**.
5. Click the row named `session`, and copy the long string of letters and numbers from the
   **Value** column. Double-click the value to select all of it.

   ![Chrome developer tools showing the session cookie](docs/session-cookie.png)

6. In VS Code, create a new file called `.env` in this folder (it starts with a dot, and has
   nothing before the dot). Put this in it, pasting your value after the `=`:

   ```
   session=your-session-value-here
   ```

Treat that value like a password and don't share it. Git ignores `.env`, so it won't be uploaded.

<details>
<summary>Using Firefox?</summary>

It's the same idea, but the tab is called **Storage** instead of **Application**. Open
**Storage → Cookies → https://adventofcode.com** and copy the `session` value.

![Firefox developer tools showing the session cookie](docs/session-cookie-firefox.png)

</details>

## Doing a puzzle

Puzzles unlock at midnight Eastern time. For each day (using day 1 as the example):

1. Read the puzzle at [adventofcode.com/2026](https://adventofcode.com/2026).
2. Download your input:
   ```
   npm run fetch 1
   ```
   This creates `day01/data.js` (your input) and `day01/solution.js` (your code).
3. Write your solution in `day01/solution.js` and run it:
   ```
   npm run day 1
   ```
4. Submit your answer on the puzzle page. If it's right, Part 2 unlocks. It uses the same
   input, so keep working in the same file.

Running `fetch` again for a day you've already started is safe. It won't overwrite files that already exist.

## Your data

`data.js` looks like this:

```js
export const test = [];

export const data = [
  "431",
  "436",
  // ...
];
```

`data` is your puzzle input, with **one string per line**. Even lines that look like numbers are
strings, so convert them first:

```js
"431" + "1"          // "4311" 😬
Number("431") + 1    // 432

const numbers = data.map(Number);
```

**Start with the example.** Every puzzle has a small example with the answer given. Paste it
into `test` (one line per string) and get that working first:

```js
import { data, test } from './data.js';

const input = test; // switch to `data` once you match the example's answer
```

It's much easier to find bugs on 10 lines than on 1,000.

## Tips

- `console.log` everything when your answer is wrong.
- Re-read the puzzle. Most wrong answers come from a missed detail.
- Messy code that gets the star still counts.
- Stuck? Ask for a hint, not the answer.
- [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript) is the best place to look things
  up, so add "MDN" to your searches (like "MDN array sort").

## Troubleshooting

- **`data.js` contains "Please log in" or some other error instead of input:** your session value is
  missing or expired. Grab a fresh one, update `.env`, delete that day's `data.js`, and fetch again.
- **`Cannot find module ... solution.js`:** you haven't fetched that day yet, or your terminal isn't in this folder.
- **`npm`/`node` not found:** install Node.js, then restart your terminal.

## Sharing

Advent of Code asks people not to post their puzzle inputs publicly, so the `data.js` files
are in `.gitignore`. You can push this to GitHub and your inputs will stay on your computer.
