/**
 * A specialized version of `_.lastIndexOf` which performs strict equality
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
 * @requires 0 <= fromIndex && fromIndex < array.length
 * @ensures -1 <= result && result <= fromIndex
 * @ensures result === -1 || array[result] === value
 */
function strictLastIndexOf(array, value, fromIndex) {
  var index = fromIndex + 1;
  while (index--) {
    if (array[index] === value) {
      return index;
    }
  }
  return index;
}

export default strictLastIndexOf;
