const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const script = fs.readFileSync(path.join(__dirname, 'golf-handicap.js'), 'utf8');
const { estimateHandicap } = vm.runInNewContext(`${script}; ({ estimateHandicap })`);
const rounds = JSON.parse(fs.readFileSync(path.join(__dirname, 'golf-rounds.json'), 'utf8'));

test('estimates handicap from the lowest eight of the latest 20 eligible scores', () => {
    assert.equal(estimateHandicap(rounds), 27.8);
});

test('requires 20 eligible rounds and their differentials', () => {
    assert.equal(estimateHandicap(rounds.slice(0, 20)), null);
    const missing = rounds.map(round => ({ ...round }));
    delete missing[4].differential;
    assert.equal(estimateHandicap(missing), null);
});

test('excludes inactive scores and does not use older scores', () => {
    const changed = rounds.map(round => ({ ...round }));
    changed[0].differential = -20;
    changed[22].differential = -20;
    assert.equal(estimateHandicap(changed), 27.8);
});
