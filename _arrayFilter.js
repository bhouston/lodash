/**
 * A specialized version of `_.filter` for arrays without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} predicate The function invoked per iteration.
 * @returns {Array} Returns the new filtered array.
 */
/**
 * VerifyScript contract.
 *
 * @param {readonly number[]} array
 * @param {(value: number, index: number, array: readonly number[]) => boolean} predicate
 * @returns {readonly number[]}
 * @pure predicate
 * @ensures result.length <= array.length
 */
function arrayFilter(array, predicate) {
  var index = -1,
      length = array == null ? 0 : array.length,
      resIndex = 0,
      /** @type {number[]} */
      result = [];

  while (++index < length) {
    var value = array[index];
    if (predicate(value, index, array)) {
      result[resIndex++] = value;
    }
  }
  return result;
}

export default arrayFilter;
