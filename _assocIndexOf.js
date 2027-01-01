import eq from './eq.js';

/**
 * Gets the index at which the `key` is found in `array` of key-value pairs.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {*} key The key to search for.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
/**
 * VerifyScript contract, checked for pairs of numbers only.
 *
 * @param {readonly (readonly [number, number])[]} array
 * @param {number} key
 * @returns {int}
 * @ensures -1 <= result && result < array.length
 * @ensures found: result === -1 || array[result][0] === key || (Number.isNaN(array[result][0]) && Number.isNaN(key))
 */
function assocIndexOf(array, key) {
  var length = array.length;
  while (length--) {
    if (eq(array[length][0], key)) {
      return length;
    }
  }
  return -1;
}

export default assocIndexOf;
