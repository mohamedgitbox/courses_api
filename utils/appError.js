class AppError extends Error {
    constructor(message, statusCode, statusText) {
        super(message);
        this.statusCode = statusCode;
        this.statusText = statusText || (statusCode >= 500 ? "error" : "fail");
        this.isOperational = true;
    }
}

module.exports = AppError; 