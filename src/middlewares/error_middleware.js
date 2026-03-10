/**
 * Global Error Handling Middleware
 * ----------------------------------
 * This middleware handles all errors in the application.
 * It ensures consistent error responses are sent to the client.
 *
 * It should be used after all routes in the Express app.
 *
 * Example usage:
 *    app.use(globalErrorHandler);
 *
 * @param {Error} err - The error object passed from next(err)
 * @param {Object} req - Express request object
 * @param {Object} res - Express response object
 * @param {Function} next - Express next middleware function
 */
const globalErrorHandler = (err, req, res, next) => {

    /**
     * Default status code:
     * If error has no statusCode, use 500 (Internal Server Error)
     */
    err.statusCode = err.statusCode || 500;

    /**
     * Default status:
     * If error has no status, set it to "Error"
     */
    err.status = err.status || "Error";

    /**
     * Send standardized JSON error response
     */
    res.status(err.statusCode).json({
        status: err.status,
        message: err.message
    });
};

export default globalErrorHandler;