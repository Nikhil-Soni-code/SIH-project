// 404 handler
export function notFoundHandler(_req, res, _next) {
	return res.status(404).json({ error: 'Not Found' });
}

// Centralized error handler
export function errorHandler(err, _req, res, _next) {
	const status = err.statusCode || 500;
	const body = {
		error: err.message || 'Internal Server Error'
	};
	// eslint-disable-next-line no-console
	console.error('Error:', err);
	return res.status(status).json(body);
}


