import baseFindIndex from './_baseFindIndex.js';
import baseIsNaN from './_baseIsNaN.js';
import strictIndexOf from './_strictIndexOf.js';

/**
 * The base implementation of `_.indexOf` without `fromIndex` bounds checks.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {*} value The value to search for.
 * @param {number} fromIndex The index to search from.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
/**
 * VerifyScript contract.
 *
 * @param {readonly unknown[]} array
 * @param {unknown} value
 * @param {int} fromIndex
 * @returns {int}
 * @requires 0 <= fromIndex
 * @ensures result === -1 || (fromIndex <= result && result < array.length)
 * @ensures implies(!Number.isNaN(value), result === -1 || array[result] === value)
 * @ensures implies(!Number.isNaN(value), forall(fromIndex, result === -1 ? array.length : result, (i) => array[i] !== value))
 */
function baseIndexOf(array, value, fromIndex) {
  return value === value
    ? strictIndexOf(array, value, fromIndex)
    : baseFindIndex(array, baseIsNaN, fromIndex);
}

export default baseIndexOf;
