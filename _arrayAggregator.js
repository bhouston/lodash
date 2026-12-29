/**
 * A specialized version of `baseAggregator` for arrays.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} setter The function to set `accumulator` values.
 * @param {Function} iteratee The iteratee to transform keys.
 * @param {Object} accumulator The initial aggregated object.
 * @returns {Function} Returns `accumulator`.
 */
/**
 * VerifyScript contract for observers that leave the accumulator untouched.
 *
 * @param {readonly number[]} array
 * @param {(acc: readonly number[], value: number, key: number, array: readonly number[]) => void} setter
 * @param {(value: number) => number} iteratee
 * @param {readonly number[]} accumulator
 * @returns {readonly number[]}
 * @pure setter
 * @pure iteratee
 * @ensures result.length === accumulator.length
 * @ensures result.every((value, i) => Object.is(value, accumulator[i]))
 */
function arrayAggregator(array, setter, iteratee, accumulator) {
  var index = -1,
      length = array == null ? 0 : array.length;

  while (++index < length) {
    var value = array[index];
    setter(accumulator, value, iteratee(value), array);
  }
  return accumulator;
}

export default arrayAggregator;
