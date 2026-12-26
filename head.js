/**
 * Gets the first element of `array`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @alias first
 * @category Array
 * @param {Array} array The array to query.
 * @returns {*} Returns the first element of `array`.
 * @example
 *
 * _.head([1, 2, 3]);
 * // => 1
 *
 * _.head([]);
 * // => undefined
 */
/**
 * RattleScript contract, checked for arrays of numbers.
 *
 * @param {readonly number[]} array
 * @returns {number | undefined}
 * @ensures empty: array.length !== 0 || result === undefined
 * @ensures first: array.length === 0 || Object.is(result, array[0])
 */
function head(array) {
  return (array && array.length) ? array[0] : undefined;
}

export default head;
