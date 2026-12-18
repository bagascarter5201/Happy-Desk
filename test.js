'use strict';

const assert = require('node:assert/strict');
const { createDeskPlan } = require('./index.js');

const plan = createDeskPlan();
assert.deepEqual(plan, {
  rounds: 4,
  focusMinutes: 50,
  breakMinutes: 10,
  totalMinutes: 230,
});
assert.ok(Object.isFrozen(plan));
assert.throws(() => { plan.rounds = 2; }, TypeError);
assert.equal(createDeskPlan({ rounds: 1 }).totalMinutes, 50);
assert.equal(createDeskPlan({ rounds: 2, focusMinutes: 25, breakMinutes: 5 }).totalMinutes, 55);
assert.equal(createDeskPlan({ rounds: 24, focusMinutes: 240, breakMinutes: 240 }).totalMinutes, 11280);

for (const field of ['rounds', 'focusMinutes', 'breakMinutes']) {
  for (const value of [0, -1, 1.5, NaN, Infinity, '2', null]) {
    assert.throws(() => createDeskPlan({ [field]: value }), RangeError);
  }
  const limit = field === 'rounds' ? 24 : 240;
  assert.throws(() => createDeskPlan({ [field]: limit + 1 }), RangeError);
}

assert.deepEqual(createDeskPlan(undefined), plan);
assert.deepEqual(createDeskPlan({}), plan);
for (const value of [null, false, true, 2, '2', Symbol('options'), 2n, [], [2], () => {}]) {
  assert.throws(() => createDeskPlan(value), {
    name: 'TypeError',
    message: 'options must be a non-null, non-array object',
  });
}

const options = { rounds: 2 };
createDeskPlan(options);
assert.deepEqual(options, { rounds: 2 });
console.log('All tests passed.');
