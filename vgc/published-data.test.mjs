import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { choosePublishedAction } from './published-data.js';

test('loads published data for a new browser and updates an unedited browser', () => {
  assert.equal(choosePublishedAction(null, null, 'new'), 'load');
  assert.equal(choosePublishedAction('old', 'old', 'new'), 'load');
});

test('preserves local edits when published data changes or has no baseline', () => {
  assert.equal(choosePublishedAction('edited', 'old', 'new'), 'keep');
  assert.equal(choosePublishedAction('existing', null, 'new'), 'keep');
});

test('recognizes when local data already matches the published data', () => {
  assert.equal(choosePublishedAction('new', 'old', 'new'), 'record');
});
