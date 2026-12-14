import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { wordCount, readingTime, speakingTime, estimate } from '../src/index.js';

describe('wordCount', () => {
  it('counts words in a normal sentence', () => {
    assert.equal(wordCount('Hello world, this is a test.'), 6);
  });

  it('returns 0 for empty string', () => {
    assert.equal(wordCount(''), 0);
  });

  it('returns 0 for whitespace-only string', () => {
    assert.equal(wordCount('   \n\t  '), 0);
  });

  it('handles multiple spaces and newlines', () => {
    assert.equal(wordCount('one   two\n\nthree'), 3);
  });

  it('throws TypeError for non-string input', () => {
    assert.throws(() => wordCount(42), TypeError);
    assert.throws(() => wordCount(null), TypeError);
    assert.throws(() => wordCount(undefined), TypeError);
  });
});

describe('readingTime', () => {
  it('normal case: ~200 words should be about 1 minute', () => {
    const text = 'word '.repeat(200).trim();
    assert.equal(readingTime(text), 1);
  });

  it('edge case: empty text returns 0', () => {
    assert.equal(readingTime(''), 0);
    assert.equal(readingTime('   '), 0);
  });

  it('edge case: very short text still returns at least 1', () => {
    assert.equal(readingTime('Hi'), 1);
  });

  it('custom wpm works', () => {
    const text = 'word '.repeat(100).trim(); // 100 words
    assert.equal(readingTime(text, { wpm: 100 }), 1);
    assert.equal(readingTime(text, { wpm: 50 }), 2);
  });

  it('throws on invalid wpm', () => {
    assert.throws(() => readingTime('hello', { wpm: 0 }), RangeError);
    assert.throws(() => readingTime('hello', { wpm: -10 }), RangeError);
    assert.throws(() => readingTime('hello', { wpm: 'fast' }), RangeError);
  });
});

describe('speakingTime', () => {
  it('normal case uses slower default speed', () => {
    const text = 'word '.repeat(130).trim();
    assert.equal(speakingTime(text), 1);
  });

  it('empty text returns 0', () => {
    assert.equal(speakingTime(''), 0);
  });

  it('short text returns at least 1', () => {
    assert.equal(speakingTime('Hello there'), 1);
  });
});

describe('estimate', () => {
  it('returns all three values together', () => {
    const text = 'This is a short sample text for testing.';
    const result = estimate(text);

    assert.ok('words' in result);
    assert.ok('reading' in result);
    assert.ok('speaking' in result);
    assert.equal(result.words, 8);
    assert.equal(result.reading, 1);
    assert.equal(result.speaking, 1);
  });
});