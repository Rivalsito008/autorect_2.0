import Product from "../models/Product.js";

const ALLOWED_CATEGORIES = [
  "Motor",
  "Frenos",
  "Suspensión",
  "Transmisión",
  "Eléctrico",
  "Carrocería",
  "Lubricantes",
  "Otros"
];

export const validateCreateProduct = async (req, res, next) => {
  const errors = [];
  const { name, description, price, stock, category, brand, sku } = req.body;

  // Validate name
  if (!name) {
    errors.push({ field: "name", message: "Name is required" });
  } else if (typeof name !== "string" || name.length < 3 || name.length > 150) {
    errors.push({ field: "name", message: "Name must be between 3 and 150 characters" });
  }

  // Validate description
  if (!description) {
    errors.push({ field: "description", message: "Description is required" });
  } else if (typeof description !== "string" || description.length < 10) {
    errors.push({ field: "description", message: "Description must be at least 10 characters long" });
  }

  // Validate price
  if (price === undefined || price === null) {
    errors.push({ field: "price", message: "Price is required" });
  } else if (typeof price !== "number" || price <= 0) {
    errors.push({ field: "price", message: "Price must be a positive number" });
  }

  // Validate stock
  if (stock === undefined || stock === null) {
    errors.push({ field: "stock", message: "Stock is required" });
  } else if (!Number.isInteger(stock) || stock < 0) {
    errors.push({ field: "stock", message: "Stock must be an integer >= 0" });
  }

  // Validate category
  if (!category) {
    errors.push({ field: "category", message: "Category is required" });
  } else if (!ALLOWED_CATEGORIES.includes(category)) {
    errors.push({ field: "category", message: `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}` });
  }

  // Validate brand
  if (!brand) {
    errors.push({ field: "brand", message: "Brand is required" });
  }

  // Validate sku
  if (!sku) {
    errors.push({ field: "sku", message: "SKU is required" });
  } else {
    // Verificar si el SKU ya existe en la DB
    try {
      const existingProduct = await Product.findOne({ sku });
      if (existingProduct) {
        errors.push({ field: "sku", message: "SKU already exists in the database" });
      }
    } catch (error) {
      errors.push({ field: "sku", message: "Error validating SKU uniqueness" });
    }
  }

  if (errors.length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: errors
    });
  }

  next();
};

export const validateUpdateProduct = async (req, res, next) => {
  const errors = [];
  const { name, description, price, stock, category, brand, sku } = req.body;
  const productId = req.params.id; // Para la validación del SKU

  // Validate name (opcional en update)
  if (name !== undefined) {
    if (typeof name !== "string" || name.length < 3 || name.length > 150) {
      errors.push({ field: "name", message: "Name must be between 3 and 150 characters" });
    }
  }

  // Validate description (opcional)
  if (description !== undefined) {
    if (typeof description !== "string" || description.length < 10) {
      errors.push({ field: "description", message: "Description must be at least 10 characters long" });
    }
  }

  // Validate price (opcional)
  if (price !== undefined) {
    if (typeof price !== "number" || price <= 0) {
      errors.push({ field: "price", message: "Price must be a positive number" });
    }
  }

  // Validate stock (opcional)
  if (stock !== undefined) {
    if (!Number.isInteger(stock) || stock < 0) {
      errors.push({ field: "stock", message: "Stock must be an integer >= 0" });
    }
  }

  // Validate category (opcional)
  if (category !== undefined) {
    if (!ALLOWED_CATEGORIES.includes(category)) {
      errors.push({ field: "category", message: `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}` });
    }
  }

  // Validate brand (opcional)
  if (brand !== undefined) {
    if (typeof brand !== "string" || brand.trim() === "") {
      errors.push({ field: "brand", message: "Brand cannot be empty" });
    }
  }

  // Validate sku (opcional)
  if (sku !== undefined) {
    if (typeof sku !== "string" || sku.trim() === "") {
      errors.push({ field: "sku", message: "SKU cannot be empty" });
    } else {
      // Verificar si el SKU ya existe en OTRO producto
      try {
        const existingProduct = await Product.findOne({ sku, _id: { $ne: productId } });
        if (existingProduct) {
          errors.push({ field: "sku", message: "SKU already exists in another product" });
        }
      } catch (error) {
        errors.push({ field: "sku", message: "Error validating SKU uniqueness" });
      }
    }
  }

  if (errors.length > 0) {
    return res.status(422).json({
      success: false,
      message: "Validation failed",
      errors: errors
    });
  }

  next();
};
