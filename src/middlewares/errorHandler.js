// src/middlewares/errorHandler.js
export function errorHandler(err, req, res, next) {
  console.error("🔥 [ERROR HANDLER AKTIF] 🔥");
  console.error("Message:", err.message);
  console.error("Stack:", err.stack);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message
  });
}
