/**
 * This function is like `baseIndexOf` except that it accepts a comparator.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {*} value The value to search for.
 * @param {number} fromIndex The index to search from.
 * @param {Function} comparator The comparator invoked per element.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {T} value
 * @param {int} fromIndex
 * @param {(value: T, other: T) => boolean} comparator
 * @returns {int}
 * @pure comparator
 * @requires 0 <= fromIndex && fromIndex <= array.length
 * @ensures result === -1 || (fromIndex <= result && result < array.length && comparator(array[result], value))
 * @ensures forall(fromIndex, result === -1 ? array.length : result, (i) => !comparator(array[i], value))
 */
function baseIndexOfWith(array, value, fromIndex, comparator) {
  var index = fromIndex - 1,
      length = array.length;

  /**
   * @invariant index >= fromIndex && index <= length
   * @invariant forall(fromIndex, index, (i) => !comparator(array[i], value))
   */
  while (++index < length) {
    if (comparator(array[index], value)) {
      return index;
    }
  }
  return -1;
}

export default baseIndexOfWith;
