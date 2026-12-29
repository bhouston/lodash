/**
 * A specialized version of `_.map` for arrays without support for iteratee
 * shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns the new mapped array.
 */
/**
 * VerifyScript contract.
 *
 * @template T, R
 * @param {readonly T[]} array
 * @param {(value: T, index: number, array: readonly T[]) => R} iteratee
 * @returns {readonly R[]}
 * @pure iteratee
 * @ensures result.length === array.length
 * @ensures forall(0, result.length, (i) => Object.is(result[i], iteratee(array[i], i, array)))
 */
function arrayMap(array, iteratee) {
  var index = -1,
      length = array == null ? 0 : array.length,
      /** @type {R[]} */
      result = [];

  /**
   * @invariant 0 <= index && index <= length && result.length === index
   * @invariant forall(0, index, (i) => Object.is(result[i], iteratee(array[i], i, array)))
   * @decreases length - index
   */
  while (++index < length) {
    result.push(iteratee(array[index], index, array));
  }
  return result;
}

export default arrayMap;
