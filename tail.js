import baseSlice from './_baseSlice.js';

/**
 * Gets all but the first element of `array`.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Array
 * @param {Array} array The array to query.
 * @returns {Array} Returns the slice of `array`.
 * @example
 *
 * _.tail([1, 2, 3]);
 * // => [2, 3]
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @returns {readonly T[]}
 * @ensures result.length === Math.max(0, array.length - 1)
 * @ensures forall(0, result.length, (i) => Object.is(result[i], array[i + 1]))
 */
function tail(array) {
  var length = array == null ? 0 : array.length;
  return length ? baseSlice(array, 1, length) : [];
}

export default tail;
