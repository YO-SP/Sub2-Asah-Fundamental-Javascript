import { test } from 'node:test'; 
import assert from 'node:assert';
import { sum } from './index.js';

test('Menambahkan 2 bilangan', () => {
    assert.strictEqual(sum(2, 3), 5);
    assert.strictEqual(sum(7, 3), 10);
    assert.strictEqual(sum(0, 0), 0);
    assert.strictEqual(sum(-5, 5), 0);
    assert.strictEqual(sum(-3, 2), -1);
})


