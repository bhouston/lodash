// Run with node verifyscript.test.mjs from this directory on Node 26.
import { findCounterexample } from '@verifyscript/core';
import { deepStrictEqual } from 'node:assert/strict';

function check(generate, property) {
  const failure = findCounterexample(generate, property, { numRuns: 5000 });
  deepStrictEqual(failure, undefined);
}

import head from './head.js';
import last from './last.js';

const values = [undefined, null, -0, NaN, Infinity, -Infinity, 0, 42, false, 'x', {}, []];
check(i => Array.from({ length: i(0, 16) }, () => values[i(0, values.length - 1)]), array =>
  Object.is(head(array), array[0]) && Object.is(last(array), array[array.length - 1]));

import escapeStringChar from './_escapeStringChar.js';

const escapes = [["'", "\\'"], ['\\', '\\\\'], ['\r', '\\r'], ['\n', '\\n'], ['\u2028', '\\u2028'], ['\u2029', '\\u2029']];
check(i => escapes[i(0, escapes.length - 1)], ([chr, expected]) => escapeStringChar(chr) === expected);
