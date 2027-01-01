import baseNth from './_baseNth.js';
import toInteger from './toInteger.js';

/**
 * Gets the element at index `n` of `array`. If `n` is negative, the nth
 * element from the end is returned.
 *
 * @static
 * @memberOf _
 * @since 4.11.0
 * @category Array
 * @param {Array} array The array to query.
 * @param {number} [n=0] The index of the element to return.
 * @returns {*} Returns the nth element of `array`.
 * @example
 *
 * var array = ['a', 'b', 'c', 'd'];
 *
 * _.nth(array, 1);
 * // => 'b'
 *
 * _.nth(array, -2);
 * // => 'c';
 */
/**
 * VerifyScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {int} n
 * @returns {T | undefined}
 * @ensures implies(n >= array.length || n < -array.length, result === undefined)
 * @ensures implies(0 <= n && n < array.length, Object.is(result, array[n]))
 * @ensures implies(-array.length <= n && n < 0, Object.is(result, array[array.length + n]))
 */
function nth(array, n) {
  return (array && array.length) ? baseNth(array, toInteger(n)) : undefined;
}

export default nth;
