/**
 * A specialized version of `_.reduceRight` for arrays without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @param {*} [accumulator] The initial value.
 * @param {boolean} [initAccum] Specify using the last element of `array` as
 *  the initial value.
 * @returns {*} Returns the accumulated value.
 */
/**
 * VerifyScript contract for reductions over a dense numeric array.
 *
 * @param {readonly number[]} array
 * @param {(accumulator: number, value: number, index: number, array: readonly number[]) => number} iteratee
 * @param {number} accumulator
 * @param {boolean} initAccum
 * @returns {number}
 * @pure iteratee
 * @ensures !initAccum || array.length !== 1 || Object.is(result, array[0])
 * @ensures !initAccum || array.length !== 2 || Object.is(result, iteratee(array[1], array[0], 0, array))
 */
function arrayReduceRight(array, iteratee, accumulator, initAccum) {
  var length = array == null ? 0 : array.length;
  if (initAccum && length) {
    accumulator = array[--length];
  }
  /**
   * @invariant -1 <= length && length < array.length
   * @invariant !initAccum || array.length !== 1 || (length === -1 && Object.is(accumulator, array[0]))
   * @invariant !initAccum || array.length !== 2 || (length === 0 ? Object.is(accumulator, array[1]) : (length === -1 && Object.is(accumulator, iteratee(array[1], array[0], 0, array))))
   */
  while (length--) {
    accumulator = iteratee(accumulator, array[length], length, array);
  }
  return accumulator;
}

export default arrayReduceRight;
