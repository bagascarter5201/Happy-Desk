'use strict';

/**
 * @typedef {Readonly<{
 *   rounds: number,
 *   focusMinutes: number,
 *   breakMinutes: number,
 *   totalMinutes: number
 * }>} DeskPlan
 */

/**
 * Plan focus sessions with breaks between them, never after the last.
 * @param {{rounds?: number, focusMinutes?: number, breakMinutes?: number}} [options]
 * @returns {DeskPlan}
 */
function createDeskPlan(options = {}) {
  if (options === null || typeof options !== 'object' || Array.isArray(options)) {
    throw new TypeError('options must be a non-null, non-array object');
  }
  const { rounds = 4, focusMinutes = 50, breakMinutes = 10 } = options;

  for (const [name, value, max] of [
    ['rounds', rounds, 24],
    ['focusMinutes', focusMinutes, 240],
    ['breakMinutes', breakMinutes, 240],
  ]) {
    if (!Number.isInteger(value) || value < 1 || value > max) {
      throw new RangeError(`${name} must be an integer from 1 to ${max}`);
    }
  }

  return Object.freeze({
    rounds,
    focusMinutes,
    breakMinutes,
    totalMinutes: rounds * focusMinutes + (rounds - 1) * breakMinutes,
  });
}

module.exports = { createDeskPlan };

if (require.main === module) {
  const args = process.argv.slice(2);
  try {
    if (args.length > 1) throw new Error('Usage: node index.js [rounds]');
    const options = args.length ? { rounds: Number(args[0]) } : {};
    console.log(JSON.stringify(createDeskPlan(options), null, 2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
