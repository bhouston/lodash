/**
 * The base implementation of `_.lt` which doesn't coerce arguments.
 *
 * @private
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {boolean} Returns `true` if `value` is less than `other`,
 *  else `false`.
 */
/**
 * RattleScript contract, checked for numbers only.
 *
 * @param {number} value
 * @param {number} other
 * @returns {boolean}
 * @ensures nan: implies(Number.isNaN(value) || Number.isNaN(other), !result)
 * @ensures ordered: implies(!Number.isNaN(value) && !Number.isNaN(other), result === !(value >= other))
 */
function baseLt(value, other) {
  return value < other;
}

export default baseLt;
