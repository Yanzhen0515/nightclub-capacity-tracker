import assert from 'node:assert/strict';
import { beforeEach, afterEach, test } from 'node:test';
import { loadClubs, saveClubs } from '../src/clubData.js';

let saved;

beforeEach(() => {
  saved = new Map();
  globalThis.window = {localStorage: {
    getItem: key => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value)
  }};
});

afterEach(() => { delete globalThis.window; });

test('a saved guest count survives a reload', () => {
  const {clubs, counts} = loadClubs();
  counts.Arcane = 70;
  assert.equal(saveClubs(clubs, counts), '');
  assert.deepEqual(loadClubs(), {clubs, counts, notice: ''});
});

test('deleting every club leaves an empty roster on the next visit', () => {
  saveClubs([], {});
  assert.deepEqual(loadClubs(), {clubs: [], counts: {}, notice: ''});
});

test('unreadable or inconsistent saved counts restore a fresh demo with a notice', () => {
  const demo = loadClubs();
  saveClubs(demo.clubs, demo.counts);
  const [key] = saved.keys();
  for (const invalid of ['{', JSON.stringify({clubs: demo.clubs, counts: {...demo.counts, Soda: 21}})]) {
    saved.set(key, invalid);
    const restored = loadClubs();
    assert.deepEqual(restored.clubs, demo.clubs);
    assert.deepEqual(restored.counts, demo.counts);
    assert.ok(restored.notice);
  }
});

test('unavailable browser storage leaves the demo usable with a notice', () => {
  Object.defineProperty(window, 'localStorage', {get() { throw new Error('Storage unavailable'); }});
  const data = loadClubs();
  assert.equal(data.clubs.length, 4);
  assert.ok(data.notice);
  assert.ok(saveClubs(data.clubs, data.counts));
});
