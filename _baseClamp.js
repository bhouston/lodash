/**
 * The base implementation of `_.clamp` which doesn't coerce arguments.
 *
 * @private
 * @param {number} number The number to clamp.
 * @param {number} [lower] The lower bound.
 * @param {number} upper The upper bound.
 * @returns {number} Returns the clamped number.
 */
/**
 * VerifyScript contract, checked for numbers, with either bound left out only.
 *
 * @param {number} number
 * @param {number|undefined} lower
 * @param {number|undefined} upper
 * @returns {number}
 * @ensures nan: implies(Number.isNaN(number), Number.isNaN(result))
 * @ensures noBounds: implies(lower === undefined && upper === undefined, Object.is(result, number))
 * @ensures atLeastLower: implies(!Number.isNaN(number) && lower !== undefined && !Number.isNaN(lower), result >= lower)
 * @ensures atMostUpper: implies(!Number.isNaN(number) && upper !== undefined && (lower === undefined || lower <= upper) && !Number.isNaN(upper), result <= upper)
 * @ensures unchanged: implies((lower === undefined || lower <= number) && (upper === undefined || number <= upper), Object.is(result, number))
 * @ensures tooLow: implies(lower !== undefined && number < lower, result === lower)
 * @ensures tooHigh: implies(upper !== undefined && number > upper && (lower === undefined || lower <= upper), result === upper)
 * @ensures oneOfInputs: Object.is(result, number) || result === lower || result === upper || Number.isNaN(result)
 */
function baseClamp(number, lower, upper) {
  if (number === number) {
    if (upper !== undefined) {
      number = number <= upper ? number : upper;
    }
    if (lower !== undefined) {
      number = number >= lower ? number : lower;
    }
  }
  return number;
}

export default baseClamp;
