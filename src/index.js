/**
 * read-estimate
 * Tiny zero-dependency utility for estimating reading time,
 * speaking time, and word count from plain text.
 */

/**
 * Count the number of words in a string.
 * Treats sequences of non-whitespace characters as words.
 * @param {string} text - The input text
 * @returns {number} Number of words
 */
export function wordCount(text) {
  if (typeof text !== 'string') {
    throw new TypeError('Expected a string');
  }
  if (text.trim() === '') {
    return 0;
  }
  return text.trim().split(/\s+/).length;
}

/**
 * Estimate reading time in minutes.
 * Default speed: 200 words per minute (common blog average).
 * Always returns at least 1 for any non-empty text.
 *
 * @param {string} text - The input text
 * @param {object} [options]
 * @param {number} [options.wpm=200] - Words per minute
 * @returns {number} Estimated minutes (integer, minimum 1 if text has words)
 */
export function readingTime(text, options = {}) {
  const { wpm = 200 } = options;

  if (typeof wpm !== 'number' || wpm <= 0) {
    throw new RangeError('wpm must be a positive number');
  }

  const words = wordCount(text);
  if (words === 0) {
    return 0;
  }

  return Math.max(1, Math.ceil(words / wpm));
}

/**
 * Estimate speaking time in minutes.
 * Default speed: 130 words per minute (natural speaking pace).
 * Always returns at least 1 for any non-empty text.
 *
 * @param {string} text - The input text
 * @param {object} [options]
 * @param {number} [options.wpm=130] - Words per minute
 * @returns {number} Estimated minutes (integer, minimum 1 if text has words)
 */
export function speakingTime(text, options = {}) {
  const { wpm = 130 } = options;

  if (typeof wpm !== 'number' || wpm <= 0) {
    throw new RangeError('wpm must be a positive number');
  }

  const words = wordCount(text);
  if (words === 0) {
    return 0;
  }

  return Math.max(1, Math.ceil(words / wpm));
}

/**
 * Convenience helper that returns all estimates at once.
 * @param {string} text
 * @param {object} [options]
 * @returns {{ words: number, reading: number, speaking: number }}
 */
export function estimate(text, options = {}) {
  return {
    words: wordCount(text),
    reading: readingTime(text, { wpm: options.readingWpm ?? 200 }),
    speaking: speakingTime(text, { wpm: options.speakingWpm ?? 130 }),
  };
}

export default {
  wordCount,
  readingTime,
  speakingTime,
  estimate,
};