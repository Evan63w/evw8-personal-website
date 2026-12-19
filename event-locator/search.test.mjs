import test from 'node:test';
import assert from 'node:assert/strict';
import { parseTournamentSearch, searchTournaments } from './tournaments.js';

const query = 'latitude=47.6062&longitude=-122.3321&radius=25&country=US&game=vgc&type=challenge&type=cup&from=2026-12-18&to=2027-01-31';
const event = {
  guid: '1', name: 'Seattle Challenge', type: 'League Challenge', product: 'vg',
  date: '2026-12-19', when: '2026-12-19 10:00:00', latitude: '47.6062',
  longitude: '-122.3321', pokemon_url: 'https://example.com/event'
};

test('filters events by type, game, date and radius', async () => {
  const search = parseTournamentSearch(new URLSearchParams(query));
  const data = [
    event, { ...event, guid: 'far', latitude: '48.1' },
    { ...event, guid: 'old', date: '2026-12-17' },
    { ...event, guid: 'other', product: 'tcg' },
    { ...event, guid: 'missing', latitude: '' }
  ];
  let url;
  const result = await searchTournaments(search, async input => {
    url = input;
    return new Response(JSON.stringify(data));
  });
  assert.equal(url, 'https://pokedata.ovh/events/api/_vg/cups/challenges/_country/US');
  assert.deepEqual(result.events.map(item => item.id), ['1']);
  assert.equal(result.excludedWithoutCoordinates, 1);
});

test('rejects invalid input and malformed feed data', async () => {
  const params = new URLSearchParams(query);
  params.set('from', '2026-02-30');
  assert.throws(() => parseTournamentSearch(params), { status: 400 });
  const search = parseTournamentSearch(new URLSearchParams(query));
  await assert.rejects(searchTournaments(search, async () => new Response('{}')), { status: 502 });
});
