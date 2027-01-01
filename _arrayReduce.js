/**
 * A specialized version of `_.reduce` for arrays without support for
 * iteratee shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @param {*} [accumulator] The initial value.
 * @param {boolean} [initAccum] Specify using the first element of `array` as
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
 * @ensures !initAccum || array.length !== 2 || Object.is(result, iteratee(array[0], array[1], 1, array))
 */
function arrayReduce(array, iteratee, accumulator, initAccum) {
  var index = -1,
      length = array == null ? 0 : array.length;

  if (initAccum && length) {
    accumulator = array[++index];
  }
  /**
   * @invariant 0 <= index && index <= length
   * @invariant !initAccum || array.length !== 1 || (index === 1 && Object.is(accumulator, array[0]))
   * @invariant !initAccum || array.length !== 2 || (index === 1 ? Object.is(accumulator, array[0]) : (index === 2 && Object.is(accumulator, iteratee(array[0], array[1], 1, array))))
   */
  while (++index < length) {
    accumulator = iteratee(accumulator, array[index], index, array);
  }
  return accumulator;
}

export default arrayReduce;
