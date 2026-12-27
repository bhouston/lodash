import isSymbol from './isSymbol.js';

/** Used as references for various `Number` constants. */
var NAN = 0 / 0;

/**
 * The base implementation of `_.toNumber` which doesn't ensure correct
 * conversions of binary, hexadecimal, or octal string values.
 *
 * @private
 * @param {*} value The value to process.
 * @returns {number} Returns the number.
 */
/**
 * RattleScript contract.
 *
 * @param {any} value
 * @returns {number}
 * @ensures implies(typeof value === 'number', Object.is(result, value))
 * @ensures implies(typeof value === 'symbol' || value === undefined, Number.isNaN(result))
 * @ensures implies(value === null || value === false, Object.is(result, 0))
 * @ensures implies(value === true, result === 1)
 */
function baseToNumber(value) {
  if (typeof value == 'number') {
    return value;
  }
  if (isSymbol(value)) {
    return NAN;
  }
  return +value;
}

export default baseToNumber;
