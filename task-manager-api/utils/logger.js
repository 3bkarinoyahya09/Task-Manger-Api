const fs = require('fs');
const path = require('path');

const logFilePath = path.join(__dirname, '..', 'requests.log');

const requestLogger = (req, res, next) => {
  const logEntry = `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}\n`;

  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) {
      console.error('خطأ في تسجيل الطلب:', err.message);
    }
  });

  next();
};

module.exports = requestLogger;
