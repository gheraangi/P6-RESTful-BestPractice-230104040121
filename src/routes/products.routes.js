import express from "express";
import { products } from "../data/products.data.js";
import { validateProduct } from "../middlewares/validateProduct.js";

const router = express.Router();

/* ========== GET ALL PRODUCTS ========== */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "List semua produk",
    data: products
  });
});

/* ========== GET PRODUCT BY ID ========== */
router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`
    });
  }

  res.status(200).json({
    success: true,
    message: "Detail produk ditemukan",
    data: product
  });
});

/* ========== CREATE NEW PRODUCT (POST) ========== */
router.post("/", validateProduct, (req, res) => {
  const { name, price } = req.body;
  const newProduct = { id: products.length + 1, name, price };
  products.push(newProduct);
  res.status(201).json({
    success: true,
    message: "Produk berhasil ditambahkan",
    data: newProduct
  });
});

/* ========== UPDATE PRODUCT (PUT) ========== */
router.put("/:id", validateProduct, (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;
  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`
    });
  }
  products[index] = { id, name, price };
  res.status(200).json({
    success: true,
    message: "Produk berhasil diperbarui",
    data: products[index]
  });
});

/* ========== PARTIAL UPDATE PRODUCT (PATCH) ========== */
router.patch("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`
    });
  }

  Object.assign(product, req.body);

  res.status(200).json({
    success: true,
    message: "Produk berhasil diubah sebagian",
    data: product
  });
});

/* ========== DELETE PRODUCT ========== */
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex(p => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Produk dengan id ${id} tidak ditemukan`
    });
  }

  const deleted = products.splice(index, 1);

  res.status(200).json({
    success: true,
    message: "Produk berhasil dihapus",
    data: deleted
  });

});
// 🔥 Simulasi error untuk menguji error handler
router.get("/crash/test", (req, res) => {
  // ini akan menyebabkan error karena variabel tidak dideklarasikan
  throw new Error("Simulasi error server (tes errorHandler)");
});

export default router;