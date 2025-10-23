export default function errorMiddleware(err, req, res, next) {
  console.error("Server xatosi:", err);
  res.status(err.status || 500).json({
    message: err.message || "Server xatosi yuz berdi",
  });
}
