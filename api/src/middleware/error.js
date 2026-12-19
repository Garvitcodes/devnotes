export function notFound(req, res) {
    res.status(404).json({ error: `Route ${req.method} ${req.originalUrl} not found` });
}

export function errorHandler(err, req, res, next) {
    let status = err.status ?? 500;
    let message = err.message ?? 'Internal Server Error';
    if (err.name === 'CastError') {
        status = 400;
        message = `Invalid ${err.path}`;
    }
    if (err.name === 'ValidationError') {
        status = 400;
        message = err.message;
    }
    if (err.code === 11000) {
        status = 409;
        message = `Duplicate value entered for ${Object.keys(err.keyValue)} field, please choose another value`;
    }
    if (err.type === 'entity.parse.failed') {
        status = 400;
        message = 'Invalid JSON payload passed.';
    }
    if (status >= 500) {
        console.error(err);
        message = 'Internal Server Error';
    }
    res.status(status).json({ error: message });
}