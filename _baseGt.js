/**
 * The base implementation of `_.gt` which doesn't coerce arguments.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {boolean} Returns `true` if `value` is greater than `other`,
 *  else `false`.
 */
/**
 * RattleScript contract, checked for numbers only.
 *
 * @param {number} value
 * @param {number} other
 * @returns {boolean}
 * @ensures nan: implies(Number.isNaN(value) || Number.isNaN(other), !result)
 * @ensures ordered: implies(!Number.isNaN(value) && !Number.isNaN(other), result === !(value <= other))
 */
function baseGt(value, other) {
  return value > other;
}

export default baseGt;
