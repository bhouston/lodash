/**
 * The base implementation of `_.findIndex` and `_.findLastIndex` without
 * support for iteratee shorthands.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {Function} predicate The function invoked per iteration.
 * @param {number} fromIndex The index to search from.
 * @param {boolean} [fromRight] Specify iterating from right to left.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
/**
 * RattleScript contract. It is not verified: `@trusted` makes RattleScript assume it.
 *
 * @trusted
 * @param {readonly unknown[]} array
 * @param {any} predicate
 * @param {int} fromIndex
 * @param {boolean} [fromRight]
 * @returns {int}
 * @requires fromRight ? -1 <= fromIndex && fromIndex < array.length : 0 <= fromIndex
 * @ensures result === -1 || (0 <= result && result < array.length && (fromRight ? result <= fromIndex : fromIndex <= result))
 */
function baseFindIndex(array, predicate, fromIndex, fromRight) {
  var length = array.length,
      index = fromIndex + (fromRight ? 1 : -1);

  while ((fromRight ? index-- : ++index < length)) {
    if (predicate(array[index], index, array)) {
      return index;
    }
  }
  return -1;
}

export default baseFindIndex;
