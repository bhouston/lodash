/**
 * Checks if `value` is classified as an `Array` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an array, else `false`.
 * @example
 *
 * _.isArray([1, 2, 3]);
 * // => true
 *
 * _.isArray(document.body.children);
 * // => false
 *
 * _.isArray('abc');
 * // => false
 *
 * _.isArray(_.noop);
 * // => false
 */
/**
 * VerifyScript contract.
 *
 * @param {unknown} value
 * @returns {boolean}
 * @ensures result === Array.isArray(value)
 * @ensures implies(typeof value !== 'object' || value === null, !result)
 */
function isArray(value) {
  return Array.isArray(value);
}

export default isArray;
