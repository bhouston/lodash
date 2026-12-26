/**
 * Gets the number of `placeholder` occurrences in `array`.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {*} placeholder The placeholder to search for.
 * @returns {number} Returns the placeholder count.
 */
/**
 * RattleScript contract, checked for arrays of numbers.
 *
 * @param {readonly number[]} array
 * @param {number} placeholder
 * @returns {int}
 * @ensures 0 <= result && result <= array.length
 */
function countHolders(array, placeholder) {
  var length = array.length,
      result = 0;

  while (length--) {
    if (array[length] === placeholder) {
      ++result;
    }
  }
  return result;
}

export default countHolders;
