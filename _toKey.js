import isSymbol from './isSymbol.js';

/** Used as references for various `Number` constants. */
var INFINITY = 1 / 0;

/**
 * Converts `value` to a string key if it's not a string or symbol.
 *
 * @private
 * @param {*} value The value to inspect.
 * @returns {string|symbol} Returns the key.
 */
/**
 * VerifyScript contract.
 *
 * @param {any} value
 * @returns {any}
 * @ensures implies(typeof value === 'string' || typeof value === 'symbol', Object.is(result, value))
 * @ensures implies(value === null, result === 'null')
 * @ensures implies(value === undefined, result === 'undefined')
 * @ensures implies(value === true, result === 'true')
 * @ensures implies(value === false, result === 'false')
 * @ensures implies(Object.is(value, -0), result === '-0')
 * @ensures implies(Number.isSafeInteger(value) && !Object.is(value, -0), result === String(value))
 */
function toKey(value) {
  if (typeof value == 'string' || isSymbol(value)) {
    return value;
  }
  var result = (value + '');
  return (result == '0' && (1 / +value) == -INFINITY) ? '-0' : result;
}

export default toKey;
