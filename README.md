# read-estimate

**Tiny zero-dependency utility** to estimate reading time, speaking time, and word count from any text.

Perfect for blogs, documentation sites, newsletters, static site generators, and content tools.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

## Features

- `readingTime(text)` – estimated minutes to read (default 200 wpm)
- `speakingTime(text)` – estimated minutes to speak (default 130 wpm)
- `wordCount(text)` – accurate word count
- `estimate(text)` – all three values in one call
- Zero dependencies
- Works in Node.js and modern browsers
- Clear error messages for bad input

## Installation

```bash
npm install read-estimate
```

Or just copy `src/index.js` — it's a single file with no dependencies.

## Quick Start

```js
import { readingTime, speakingTime, wordCount, estimate } from 'read-estimate';

const text = `
  Open source is more than just code. 
  It is about collaboration, documentation, 
  testing, and helping the next person who comes along.
`;

console.log(wordCount(text));      // → 28
console.log(readingTime(text));    // → 1
console.log(speakingTime(text));   // → 1

console.log(estimate(text));
// → { words: 28, reading: 1, speaking: 1 }
```

### Custom speed

```js
// Fast reader (300 words per minute)
readingTime(text, { wpm: 300 });

// Slow, careful presentation
speakingTime(text, { wpm: 100 });
```

### Example output for different lengths

| Words | Reading (200 wpm) | Speaking (130 wpm) |
|-------|-------------------|--------------------|
| 0     | 0 min             | 0 min              |
| 50    | 1 min             | 1 min              |
| 400   | 2 min             | 4 min              |
| 1200  | 6 min             | 10 min             |

## API

### `wordCount(text: string): number`
Returns the number of words. Throws `TypeError` if the argument is not a string.

### `readingTime(text: string, options?: { wpm?: number }): number`
Returns estimated reading minutes (integer).  
Default `wpm = 200`. Always ≥ 1 for non-empty text. Returns 0 for empty/whitespace-only text.

### `speakingTime(text: string, options?: { wpm?: number }): number`
Same as above but default `wpm = 130` (natural speaking pace).

### `estimate(text: string, options?: { readingWpm?: number, speakingWpm?: number })`
Returns an object: `{ words, reading, speaking }`.

## Development

```bash
# Install dev dependencies
npm install

# Run the test suite
npm test
```

## Why this exists

Many blogs and documentation sites show “X min read”.  
Home-made formulas often return **0 min** for short posts or produce inconsistent results.  
This tiny library gives a reliable, well-tested, zero-dependency solution that anyone can drop into a project in seconds.

## License

MIT © 2026

---

**Contributions welcome!** See [PROPOSAL.md](PROPOSAL.md) for the original project plan.
**Created as final assignment for Introduction to Open Source (2026)**
