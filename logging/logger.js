module.exports = function logger(req, res, next) {
  const start = Date.now();
  const { method, originalUrl } = req;
  const ip = req.ip;
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${method} ${originalUrl} ${res.statusCode} - ${duration}ms - IP: ${ip}`);
  });
  next();
};
