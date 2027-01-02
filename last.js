/**
 * Gets the last element of `array`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Array
 * @param {Array} array The array to query.
 * @returns {*} Returns the last element of `array`.
 * @example
 *
 * _.last([1, 2, 3]);
 * // => 3
 */
/**
 * VerifyScript contract, checked for arrays of any element type.
 *
 * @template T
 * @param {readonly T[]} array
 * @returns {T | undefined}
 * @ensures empty: array.length !== 0 || result === undefined
 * @ensures last: array.length === 0 || Object.is(result, array[array.length - 1])
 */
function last(array) {
  var length = array == null ? 0 : array.length;
  return length ? array[length - 1] : undefined;
}

export default last;
