/**
 * Checks if a `cache` value for `key` exists.
 *
 * @private
 * @param {Object} cache The cache to query.
 * @param {string} key The key of the entry to check.
 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
 */
/**
 * RattleScript contract, checked for a native `Set` of strings only.
 *
 * @param {ReadonlySet<string>} cache
 * @param {string} key
 * @returns {boolean}
 * @ensures result === cache.has(key)
 */
function cacheHas(cache, key) {
  return cache.has(key);
}

export default cacheHas;
