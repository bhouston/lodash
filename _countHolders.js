/**
 * Gets the number of `placeholder` occurrences in `array`.
 *
 * @private
 * @param {readonly number[]} array The array to inspect.
 * @param {number} placeholder The placeholder to search for.
 * @returns {number} Returns the placeholder count.
 */
/**
 * @param {readonly number[]} array
 * @param {number} placeholder
 * @returns {int}
 * @ensures 0 <= result && result <= array.length
 */
function countHolders(array, placeholder) {
  var length = array.length,
      result = 0;

  /** @invariant -1 <= length && 0 <= result && result + length < array.length */
  while (length--) {
    if (array[length] === placeholder) {
      ++result;
    }
  }
  return result;
}

export default countHolders;
