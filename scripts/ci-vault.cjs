// Only the temporary CI vault contains a plugin. Confirm the first-run dialog there.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const { setTimeout: pause } = require('node:timers/promises');

const { execFileSync } = require('node:child_process');
const { PNG } = require('pngjs');

// Compare only the middle half of the actual window, avoiding edges and shadows.
async function measure(stage) {
  const { x, y, width, height } = JSON.parse(fs.readFileSync(`vault/${stage}.json`));
  const region = [x + width / 4, y + height / 4, width / 2, height / 2].map(Math.round);
  console.log('Window bounds', x, y, width, height);
  const values = [];
  const controls = [];
  for (const blue of [false, true]) {
    if (blue) fs.writeFileSync('blue', '');
    else if (fs.existsSync('blue')) fs.unlinkSync('blue');
    await pause(1500);
    const control = stage + '-control.png';
    execFileSync('screencapture', ['-x', '-R30,250,40,40', control]);
    const sample = PNG.sync.read(fs.readFileSync(control)).data;
    console.log('Control RGB', ...sample.slice(0, 3));
    controls.push(sample[0] - sample[2]);
    const file = stage + (blue ? '-blue.png' : '-red.png');
    execFileSync('screencapture', ['-x', '-R' + region.join(','), file]);
    const { data } = PNG.sync.read(fs.readFileSync(file));
    console.log('Window RGB', ...data.slice(0, 3), 'unique channel levels', new Set(data).size);
    let total = 0;
    for (let i = 0; i < data.length; i += 4) total += data[i] - data[i + 2];
    values.push(total * 4 / data.length);
  }
  if (controls[0] - controls[1] < 200) throw Error('Backdrop control invisible');
  const delta = values[0] - values[1];
  console.log('Backdrop', stage, 'red-minus-blue change:', delta.toFixed(2));
  fs.writeFileSync(`vault/${stage}.done`, '');
  return delta;
}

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
    const results = {};
    for (let i = 0; i < 45 && !fs.existsSync('vault/result.txt'); i++) {
      for (const page of browser.contexts()[0].pages()) {
        if (!page.url().startsWith('app://obsidian.md/')) continue;
        if (i % 8 === 0) console.log('Window:', (await page.locator('body').innerText()).slice(0, 550));
        const trust = page.getByRole('button', { name: /trust.*enable plugins|trust author|trust this vault/i });
        if (await trust.isVisible()) await trust.click();
      }
      for (const stage of ['active', 'reset']) {
        if (!(stage in results) && fs.existsSync(`vault/${stage}.json`)) {
          results[stage] = await measure(stage);
        }
      }
      await pause(1000);
    }
    if (fs.existsSync('vault/result.txt')) console.log(fs.readFileSync('vault/result.txt', 'utf8'));
    if (!(results.active > 5 && Math.abs(results.reset) < 2)) {
      throw Error('No conclusive visual contrast between active and reset');
    }
  } finally {
    await browser.close();
  }
}

run().catch(err => { console.error(err); process.exitCode = 1; });
