import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isValidTaskTitle } from '../src/utils/validation.js';

test('Accepts a valid task title', () => {
    assert.equal(isValidTaskTitle('Learn Jenkins'), true);
});

test('Rejects an empty title', () => {
    assert.equal(isValidTaskTitle(''), false);
});

test('Rejects whitespace-only title', () => {
    assert.equal(isValidTaskTitle('   '), false);
});

test('Rejects non-string values', () => {
    assert.equal(isValidTaskTitle(123), false);
    assert.equal(isValidTaskTitle(null), false);
    assert.equal(isValidTaskTitle(undefined), false);
});

test('Accepts a title with 200 characters', () => {
    assert.equal(isValidTaskTitle('a'.repeat(200)), true);
});

test('Rejects a title exceeding 200 characters', () => {
    assert.equal(isValidTaskTitle('a'.repeat(201)), false);
});