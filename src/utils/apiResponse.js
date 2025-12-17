export function successResponse(res, { message = "OK", data = null, status = 200 } = {}) {
  return res.status(status).json({
    success: true,
    message,
    data
  });
}

export function errorResponse(res, { message = "Error", errors = null, status = 400 } = {}) {
  return res.status(status).json({
    success: false,
    message,
    errors
  });
}
