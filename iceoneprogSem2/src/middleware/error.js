export const handleError = (error, req, res, next) => {
  console.error("⚠️ Error:", error);

  const statusCode = error.statusCode || error.status || 500;
  const errorMessage = error.message || "Something went wrong on the server.";

  res.status(statusCode).json({
    success: false,
    error: errorMessage,
  });
};
