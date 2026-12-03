var TimeLimitedCache = function() {
    this.cache = new Map();
};

/**
 * @param {number} key
 * @param {number} value
 * @param {number} duration time until expiration in ms
 * @return {boolean} if un-expired key already existed
 */
TimeLimitedCache.prototype.set = function(key, value, duration) {
    const now = Date.now();
    const entry = this.cache.get(key);
    const existed = entry !== undefined && entry.expiresAt > now;

    this.cache.set(key, { value: value, expiresAt: now + duration });
    return existed;
};

/**
 * @param {number} key
 * @return {number} value associated with key
 */
TimeLimitedCache.prototype.get = function(key) {
    const entry = this.cache.get(key);
    if (entry === undefined || entry.expiresAt <= Date.now()) {
        return -1;
    }
    return entry.value;
};

/**
 * @return {number} count of non-expired keys
 */
TimeLimitedCache.prototype.count = function() {
    const now = Date.now();
    let total = 0;
    for (const entry of this.cache.values()) {
        if (entry.expiresAt > now) {
            total++;
        }
    }
    return total;
};