/**
 * This method returns `false`.
 *
 * @static
 * @memberOf _
 * @since 4.13.0
 * @category Util
 * @returns {boolean} Returns `false`.
 * @example
 *
 * _.times(2, _.stubFalse);
 * // => [false, false]
 */
/**
 * RattleScript contract.
 *
 * @returns {boolean}
 * @ensures result === false
 */
function stubFalse() {
  return false;
}

export default stubFalse;
