/**
 * A specialized version of `_.forEach` for arrays without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns `array`.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {(value: T, index: number, array: readonly T[]) => boolean} iteratee
 * @returns {readonly T[]}
 * @pure iteratee
 * @ensures result.length === array.length
 * @ensures result.every((value, i) => Object.is(value, array[i]))
 */
function arrayEach(array, iteratee) {
  var index = -1,
      length = array == null ? 0 : array.length;

  /**
   * @invariant index >= 0 && index <= length
   */
  while (++index < length) {
    if (iteratee(array[index], index, array) === false) {
      break;
    }
  }
  return array;
}

export default arrayEach;
