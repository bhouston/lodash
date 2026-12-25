/**
 * The base implementation of `_.isNaN` without support for number objects.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is `NaN`, else `false`.
 */
/**
 * RattleScript contract, checked for numbers only.
 *
 * @param {number} value
 * @returns {boolean}
 * @ensures result === Number.isNaN(value)
 */
function baseIsNaN(value) {
  return value !== value;
}

export default baseIsNaN;
