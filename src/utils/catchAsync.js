/**
 * catchAsync Utility Function
 * -----------------------------
 * A higher-order function that wraps asynchronous route handlers
 * to automatically catch errors and pass them to the global
 * error handling middleware.
 *
 * This prevents the need to write try/catch blocks
 * in every async controller function.
 *
 * Example usage:
 *
 *    router.get('/users', catchAsync(async (req, res, next) => {
 *        const users = await User.find();
 *        res.status(200).json({ users });
 *    }));
 *
 * @param {Function} fn - Asynchronous route handler function
 * @returns {Function} - Wrapped Express middleware function
 */
const catchAsync = (fn) => {

    /**
     * Return a middleware function that executes the async function
     * and forwards any errors to Express using next()
     */
    return (req, res, next) => {

        /**
         * Execute the async function and catch any rejected promises.
         * If an error occurs, it is automatically passed to next(),
         * triggering the global error handler.
         */
        fn(req, res, next).catch(next);

    };
};

export default catchAsync;