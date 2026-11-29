const { chromium } = require('playwright');
const assert = require('assert');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8082');

  // Page loads
  await page.waitForSelector('h1');
  const title = await page.textContent('h1');
  assert(title.includes('tone check'), 'Title should say tone check');

  // Empty state shows
  const empty = await page.textContent('.empty-state');
  assert(empty.includes('Paste'), 'Empty state should prompt to paste');

  // Example buttons present
  const examples = await page.$$('.example-btn');
  assert(examples.length >= 3, 'Should have at least 3 example buttons');

  // Click passive-aggressive example
  await page.click('text=Passive-aggressive');
  await page.waitForTimeout(500);

  // Meter should appear
  const meter = await page.$('#meter:not(.hidden)');
  assert(meter, 'Meter should be visible after analysis');

  // Findings should appear
  const findings = await page.$$('.finding');
  assert(findings.length > 0, 'Should have findings for passive-aggressive text');

  // Check that findings have tone gap labels
  const gapText = await page.textContent('.finding');
  assert(gapText.includes('probably meant'), 'Finding should show intent');
  assert(gapText.includes('reads as'), 'Finding should show reads-as');

  // Test terse input directly
  await page.fill('#input', 'Sure. I\'ll look at it.');
  await page.dispatchEvent('#input', 'input');
  await page.waitForTimeout(500);
  const terseFindings = await page.$$('.finding');
  assert(terseFindings.length > 0, 'Should detect terse reply');

  // Test condescending input directly
  await page.fill('#input', 'Actually, it\'s pretty simple if you think about it. Obviously the first step is to read the docs. Does that make sense?');
  await page.dispatchEvent('#input', 'input');
  await page.waitForTimeout(500);
  const condFindings = await page.$$('.finding');
  assert(condFindings.length >= 2, 'Should detect multiple condescending signals');

  // Type clear message, should show no findings
  await page.fill('#input', 'Hi Sarah, hope you are doing well. I wanted to follow up on the project timeline. Let me know if you have any questions. Thanks!');
  await page.waitForTimeout(500);
  const clearFindings = await page.$$('.finding');
  assert(clearFindings.length === 0, 'Clear message should have no findings');

  await browser.close();
  console.log('All tests passed');
})();
