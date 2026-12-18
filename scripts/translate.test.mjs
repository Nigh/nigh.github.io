import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { translate } from './translate.mjs';

test('one request for all new strings, no automatic retries', async (t) => {
  const cwd = process.cwd();
  const dir = mkdtempSync(join(tmpdir(), 'translate-'));
  t.after(() => {
    process.chdir(cwd);
    rmSync(dir, { recursive: true, force: true });
  });
  process.chdir(dir);
  mkdirSync('i18n');
  Object.assign(process.env, {
    GITHUB_ACTIONS: 'true',
    TRANSLATION_API_KEY: 'test',
    TRANSLATION_MODEL: '',
    TRANSLATION_URL: 'https://example.invalid/translate',
  });
  const keys = Array.from({ length: 100 }, (_, i) => '新内容'.repeat(40) + i);
  const translations = keys.map((_, i) => 'Text ' + i);
  const request = t.mock.method(globalThis, 'fetch', async (_, opts) => {
    const body = JSON.parse(opts.body);
    assert.equal(body.model, 'gemini4hydrogen');
    assert.deepEqual(JSON.parse(body.messages[1].content), keys);
    return Response.json({ choices: [{ message: { content: JSON.stringify({ translations }) } }] });
  });
  await translate([]);
  await assert.rejects(translate(['字'.repeat(90000)]), /budget/);
  assert.equal(request.mock.callCount(), 0);
  await translate(keys);
  assert.equal(request.mock.callCount(), 1);
  const read = () => JSON.parse(readFileSync('i18n/en.json'));
  const initial = read();
  assert.deepEqual(initial[keys[99]], { text: 'Text 99', meta: { model: 'gemini4hydrogen' } });
  process.env.TRANSLATION_MODEL = 'new-alias';
  await translate(keys);
  assert.equal(request.mock.callCount(), 1);
  request.mock.mockImplementation(async (_, opts) => {
    const body = JSON.parse(opts.body);
    assert.deepEqual(JSON.parse(body.messages[1].content), ['新增条目']);
    return Response.json({
      model: 'resolved-v2',
      choices: [{ message: { content: JSON.stringify({ translations: ['New entry'] }) } }],
    });
  });
  await translate([keys[0], '新增条目']);
  const updated = read();
  assert.deepEqual(updated, {
    ...initial,
    新增条目: { text: 'New entry', meta: { model: 'resolved-v2', requestedModel: 'new-alias' } },
  });

  request.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  await assert.rejects(translate(['限流']), /429/);
  assert.equal(request.mock.callCount(), 3);
  assert.deepEqual(read(), updated);
});
