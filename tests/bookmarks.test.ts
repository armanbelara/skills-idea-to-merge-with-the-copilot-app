import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeUrl, parseBookmarks, formatBookmark, generateSlug, createBookmark,
} from '../src/lib/bookmarks.ts';

test('URL with and without https:// normalises to the same value', () => {
  const a = normalizeUrl('www.example.com');
  assert.equal(a, 'https://www.example.com');
  assert.equal(normalizeUrl('https://www.example.com'), a);
  assert.equal(normalizeUrl('  https://www.example.com/ '), a);
});

test('invalid URLs are rejected', () => {
  for (const v of ['', '   ', 'not a url', 'javascript:alert(1)', 'ftp://x.com', 42, null]) {
    assert.equal(normalizeUrl(v), null);
  }
});

test('loading empty, corrupted, legacy or non-array values recovers', () => {
  for (const raw of [null, undefined, '', '   ', '{oops', 'null', '42', '"str"', '{"url":"a","slug":"b"}',
    '["https://a.com","https://b.com"]', '[null,1,{"url":5,"slug":"mona-1"},{"url":"x"}]']) {
    assert.deepEqual(parseBookmarks(raw), []);
  }
});

test('valid entries are kept while malformed ones are dropped', () => {
  const raw = JSON.stringify([{ url: 'example.com', slug: 'mona-7fk2' }, { url: 1 }, 'x']);
  assert.deepEqual(parseBookmarks(raw), [{ url: 'https://example.com', slug: 'mona-7fk2' }]);
});

test('bookmark formats as "<url> :: <slug>"', () => {
  assert.equal(
    formatBookmark({ url: 'https://www.example.com', slug: 'mona-7fk2' }),
    'https://www.example.com :: mona-7fk2',
  );
});

test('slugs are mona- plus 4 base62 chars and unique per list', () => {
  assert.match(generateSlug(), /^mona-[0-9a-zA-Z]{4}$/);
  const first = createBookmark('example.com', [], () => 0)!;
  assert.equal(first.slug, 'mona-0000');
  let n = 0;
  const second = createBookmark('b.com', [first], () => (n++ < 4 ? 0 : 0.5))!;
  assert.notEqual(second.slug, first.slug);
});
