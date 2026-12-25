/**
 * A specialized version of `_.indexOf` which performs strict equality
 * comparisons of values, i.e. `===`.
 *
 * @private
 * @param {readonly number[]} array The array to inspect.
 * @param {number} value The value to search for.
 * @param {int} fromIndex The index to search from.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
/**
 * @param {readonly number[]} array
 * @param {number} value
 * @param {int} fromIndex
 * @returns {int}
 * @requires 0 <= fromIndex
 * @ensures result === -1 || (fromIndex <= result && result < array.length && array[result] === value)
 * @ensures result !== -1 || forall(fromIndex, array.length, (i) => array[i] !== value)
 */
function strictIndexOf(array, value, fromIndex) {
  var index = fromIndex - 1,
      length = array.length;

  while (++index < length) {
    if (array[index] === value) {
      return index;
    }
  }
  return -1;
}

export default strictIndexOf;
