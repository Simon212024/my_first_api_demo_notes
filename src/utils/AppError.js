/**
 * Custom Application Error Class
 * --------------------------------
 * Extends the built-in JavaScript Error class to create
 * operational (trusted) errors with HTTP status codes.
 * 
 * This helps distinguish between:
 *  - Operational errors (expected errors like invalid input, not found, etc.)
 *  - Programming errors (bugs in the code)
 * 
 * Example:
 *    throw new AppError('User not found', 404);
 */
class AppError extends Error {

    /**
     * Creates a new AppError instance
     * 
     * @param {string} message - The error message description
     * @param {number} statusCode - HTTP status code (e.g., 400, 404, 500)
     */
    constructor(message, statusCode) {
        super(message);

        /**
         * HTTP status code
         * @type {number}
         */
        this.statusCode = statusCode;

        /**
         * Error status type:
         * - 'Fail' for 4xx errors (client errors)
         * - 'Error' for 5xx errors (server errors)
         * @type {string}
         */
        this.status = `${statusCode}`.startsWith('4') ? 'Fail' : 'Error';

        /**
         * Indicates whether the error is operational
         * (trusted error we created intentionally)
         * @type {boolean}
         */
        this.isOperational = true;

        // Removes constructor call from stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}

export default AppError;