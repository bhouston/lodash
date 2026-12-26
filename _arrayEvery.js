/**
 * A specialized version of `_.every` for arrays without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} predicate The function invoked per iteration.
 * @returns {boolean} Returns `true` if all elements pass the predicate check,
 *  else `false`.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {(value: T, index: number, array: readonly T[]) => boolean} predicate
 * @returns {boolean}
 * @pure predicate
 * @ensures result === array.every((value, i) => predicate(value, i, array))
 */
function arrayEvery(array, predicate) {
  var index = -1,
      length = array == null ? 0 : array.length;

  /**
   * @invariant index >= 0 && index <= length
   * @invariant forall(0, index, (i) => predicate(array[i], i, array))
   */
  while (++index < length) {
    if (!predicate(array[index], index, array)) {
      return false;
    }
  }
  return true;
}

export default arrayEvery;
