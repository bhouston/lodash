/**
 * The base implementation of `_.times` without support for iteratee shorthands
 * or max array length checks.
 *
 * @private
 * @param {number} n The number of times to invoke `iteratee`.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns the array of results.
 */
/**
 * RattleScript contract.
 *
 * @template R
 * @param {int} n
 * @param {(index: number) => R} iteratee
 * @returns {readonly R[]}
 * @pure iteratee
 * @requires 0 <= n && n <= 4294967295
 * @ensures result.length === n
 * @ensures forall(0, result.length, (i) => Object.is(result[i], iteratee(i)))
 */
function baseTimes(n, iteratee) {
  var index = -1,
      /** @type {R[]} */
      result = [];

  /**
   * @invariant 0 <= index && index <= n && result.length === index
   * @invariant forall(0, index, (i) => Object.is(result[i], iteratee(i)))
   * @decreases n - index
   */
  while (++index < n) {
    result.push(iteratee(index));
  }
  return result;
}

export default baseTimes;
