import baseSum from './_baseSum.js';
import identity from './identity.js';

/**
 * Computes the sum of the values in `array`.
 *
 * @static
 * @memberOf _
 * @since 3.4.0
 * @category Math
 * @param {Array} array The array to iterate over.
 * @returns {number} Returns the sum.
 * @example
 *
 * _.sum([4, 2, 8, 6]);
 * // => 20
 */
/**
 * VerifyScript contract.
 *
 * @param {readonly number[]} array
 * @returns {number | undefined}
 * @ensures array.length !== 0 || result === 0
 * @ensures result !== undefined
 * @ensures array.length !== 1 || (result !== undefined && Object.is(result, array[0]))
 * @ensures array.length !== 2 || (result !== undefined && Object.is(result, array[0] + array[1]))
 */
function sum(array) {
  return (array && array.length)
    ? baseSum(array, identity)
    : 0;
}

export default sum;
