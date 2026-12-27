// Only the temporary CI vault contains a plugin. Confirm the first-run dialog there.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const { setTimeout: pause } = require('node:timers/promises');

async function run() {
  if (!process.env.GITHUB_ACTIONS || process.cwd() !== process.env.RUNNER_TEMP) {
    throw Error('Run only in the temporary Actions directory');
  }
  let browser;
  for (let i = 0; i < 30 && !browser; i++) {
    await pause(500);
    browser = await chromium.connectOverCDP('http://127.0.0.1:9222').catch(() => null);
  }
  if (!browser) throw Error('Obsidian window unavailable');
  try {
    for (let i = 0; i < 45 && !fs.existsSync('vault/result.txt'); i++) {
      for (const page of browser.contexts()[0].pages()) {
        if (!page.url().startsWith('app://obsidian.md/')) continue;
        if (i % 8 === 0) console.log('Window:', (await page.locator('body').innerText()).slice(0, 550));
        const trust = page.getByRole('button', { name: /trust.*enable plugins|trust author|trust this vault/i });
        if (await trust.isVisible()) await trust.click();
      }
      await pause(1000);
    }
  } finally {
    await browser.close();
  }
}

run().catch(err => { console.error(err); process.exitCode = 1; });
