export function validateProduct(req, res, next) {
  const { name, price } = req.body;

  const errors = {};
  if (name === undefined || name === null || String(name).trim() === "")
    errors.name = "name is required";
  if (price === undefined || price === null || price === "" || isNaN(Number(price)))
    errors.price = "price is required and must be a number";

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors
    });
  }

  // normalisasi/conversion
  req.body.price = Number(price);
  next();
}
