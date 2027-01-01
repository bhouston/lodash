import baseToString from './_baseToString.js';

/**
 * Converts `value` to a string. An empty string is returned for `null`
 * and `undefined` values. The sign of `-0` is preserved.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 * @example
 *
 * _.toString(null);
 * // => ''
 *
 * _.toString(-0);
 * // => '-0'
 *
 * _.toString([1, 2, 3]);
 * // => '1,2,3'
 */
/**
 * VerifyScript contract.
 *
 * @param {unknown} value
 * @returns {string}
 * @ensures implies(value === null || value === undefined, result === '')
 * @ensures implies(typeof value === 'string', result === value)
 */
function toString(value) {
  return value == null ? '' : baseToString(value);
}

export default toString;
