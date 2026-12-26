/**
 * This function is like `arrayIncludes` except that it accepts a comparator.
 *
 * @private
 * @param {Array} [array] The array to inspect.
 * @param {*} target The value to search for.
 * @param {Function} comparator The comparator invoked per element.
 * @returns {boolean} Returns `true` if `target` is found, else `false`.
 */
/**
 * RattleScript contract.
 *
 * @template T
 * @param {readonly T[]} array
 * @param {T} value
 * @param {(value: T, other: T) => boolean} comparator
 * @returns {boolean}
 * @pure comparator
 * @ensures result === array.some((other) => comparator(value, other))
 */
function arrayIncludesWith(array, value, comparator) {
  var index = -1,
      length = array == null ? 0 : array.length;

  /**
   * @invariant index >= 0 && index <= length
   * @invariant forall(0, index, (i) => !comparator(value, array[i]))
   */
  while (++index < length) {
    if (comparator(value, array[index])) {
      return true;
    }
  }
  return false;
}

export default arrayIncludesWith;
