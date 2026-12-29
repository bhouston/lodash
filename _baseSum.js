/**
 * The base implementation of `_.sum` and `_.sumBy` without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} array The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {number} Returns the sum.
 */
/**
 * VerifyScript contract.
 *
 * @param {readonly number[]} array
 * @param {(value: number) => number} iteratee
 * @returns {number | undefined}
 * @pure iteratee
 * @ensures (result === undefined) === (array.length === 0)
 * @ensures array.length !== 1 || (result !== undefined && Object.is(result, iteratee(array[0])))
 * @ensures array.length !== 2 || (result !== undefined && Object.is(result, iteratee(array[0]) + iteratee(array[1])))
 */
function baseSum(array, iteratee) {
  var result,
      index = -1,
      length = array.length;

  /**
   * @invariant 0 <= index && index <= length
   * @invariant (result === undefined) === (index === 0)
   * @invariant index !== 1 || (result !== undefined && Object.is(result, iteratee(array[0])))
   * @invariant index !== 2 || (result !== undefined && Object.is(result, iteratee(array[0]) + iteratee(array[1])))
   */
  while (++index < length) {
    var current = iteratee(array[index]);
    if (current !== undefined) {
      result = result === undefined ? current : (result + current);
    }
  }
  return result;
}

export default baseSum;
