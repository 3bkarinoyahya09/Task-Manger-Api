const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message;

  // خطأ في صيغة الـ ObjectId
  if (err.name === 'CastError') {
    statusCode = 404;
    message = 'المورد غير موجود';
  }

  // خطأ تكرار قيمة فريدة (unique)
  if (err.code === 11000) {
    statusCode = 400;
    const field = Object.keys(err.keyValue).join(', ');
    message = `القيمة الخاصة بـ (${field}) مستخدمة بالفعل`;
  }

  // خطأ التحقق من صحة البيانات (validation)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
  }

  res.status(statusCode).json({
    success: false,
    message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

module.exports = errorHandler;
