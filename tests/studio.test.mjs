import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const html = readFileSync('index.html', 'utf8');
test('includes the educational disclaimer at the start of the body', () => {
  assert.match(html, /<body><div class="disclaimer">This website was created for educational purposes only and does not represent or reflect the official website of the business\.<\/div>/);
});
test('navigation destinations exist', () => {
  for (const id of ['home', 'menu', 'builder', 'visit']) assert.match(html, new RegExp(`id="${id}"`));
});
test('drink builder has all customization inputs and summary outputs', () => {
  for (const name of ['flavor', 'base', 'sweetness', 'ice', 'toppings']) assert.match(html, new RegExp(`name="${name}"`));
  for (const id of ['drink-name', 'summary-sweetness', 'summary-ice', 'summary-toppings']) assert.match(html, new RegExp(`id="${id}"`));
});
test('local image exists', () => assert.ok(existsSync('assets/drinks.jpg')));
