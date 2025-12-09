import { test } from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('Menambahkan dua bilangan bernilai positif', () => {
  assert.strictEqual(sum(3, 3), 6);
  assert.strictEqual(sum(0, 0), 0);
  assert.strictEqual(sum(10, 1), 11);
});

test('Result = 0 jika salah satu argumen bertipe data bukan number', () => {
  assert.strictEqual(sum('a', 45), 0);
  assert.strictEqual(sum(100, 'b'), 0);
  assert.strictEqual(sum(null, 5), 0);
  assert.strictEqual(sum(undefined, 1), 0);
  assert.strictEqual(sum(true, false), 0);
});

test('Result = 0 jika salah satu bilangan bernilai negatif', () => {
  assert.strictEqual(sum(-1, 91), 0);
  assert.strictEqual(sum(140, -2), 0);
  assert.strictEqual(sum(-7, -7), 0);
  assert.strictEqual(sum(-12, 0), 0);
  assert.strictEqual(sum(0, -2), 0);
});
