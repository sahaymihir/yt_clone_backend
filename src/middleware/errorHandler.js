/**
 * @name notFound
 * @description Middleware to handle 404 errors
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} next - The next middleware function
 */
const notFound = (req, res, next) => {
	const error = new Error(`Not Found - ${req.originalUrl}`);
	res.status(404);
	next(error);
};

/**
 * @name errorHandler
 * @description Middleware to handle error responses
 * @param {Object} err - The error object
 * @param {Object} req - The request object
 * @param {Object} res - The response object
 * @param {Function} _next - The next middleware function
 */
const errorHandler = (err, req, res, _next) => {
	let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
	let message = err.message;

	res.status(statusCode).json({
		message,
		stack: err.stack,
	});
};

export { errorHandler, notFound };
