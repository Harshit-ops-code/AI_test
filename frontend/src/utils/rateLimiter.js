class RateLimiter {
    constructor(maxRequests = 10, windowMs = 60000) {
        this.maxRequests = maxRequests;
        this.windowMs = windowMs;
        this.requests = [];
    }

    canMakeRequest() {
        const now = Date.now();
        // Remove old requests outside the time window
        this.requests = this.requests.filter(time => now - time < this.windowMs);

        return this.requests.length < this.maxRequests;
    }

    recordRequest() {
        this.requests.push(Date.now());
    }

    getRemainingRequests() {
        const now = Date.now();
        this.requests = this.requests.filter(time => now - time < this.windowMs);
        return Math.max(0, this.maxRequests - this.requests.length);
    }

    getResetTime() {
        if (this.requests.length === 0) return 0;
        const oldestRequest = Math.min(...this.requests);
        return Math.max(0, this.windowMs - (Date.now() - oldestRequest));
    }
}

// Create rate limiters for different endpoints
export const evaluationLimiter = new RateLimiter(5, 60000); // 5 evaluations per minute
export const chatLimiter = new RateLimiter(20, 60000); // 20 chat messages per minute

export function checkRateLimit(limiter, action = 'request') {
    if (!limiter.canMakeRequest()) {
        const resetTime = Math.ceil(limiter.getResetTime() / 1000);
        throw new Error(
            `Rate limit exceeded. Please wait ${resetTime} seconds before making another ${action}.`
        );
    }
    limiter.recordRequest();
}
