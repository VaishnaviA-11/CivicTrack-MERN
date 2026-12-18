export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(err, _req, res, _next) {
  console.error(err);
  if (err.code === 11000) return res.status(409).json({ message: "A record with this value already exists" });
  if (err.name === "ValidationError") return res.status(400).json({ message: err.message });
  if (err.name === "CastError") return res.status(400).json({ message: "Invalid ID" });
  if (err instanceof SyntaxError && "body" in err) return res.status(400).json({ message: "Invalid JSON body" });
  if (err.code === "LIMIT_FILE_SIZE") return res.status(400).json({ message: "Image must be 3 MB or smaller" });
  res.status(err.status || 500).json({ message: err.message || "Server error" });
}
