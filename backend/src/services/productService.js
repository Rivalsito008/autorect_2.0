import Product from "../models/Product.js";

class ProductService {
  /**
   * 1. getAllProducts(filters)
   * Acepta filtros opcionales: category, brand, isActive, búsqueda por name (regex, case-insensitive)
   * Retorna lista de productos activos ordenados por nombre
   */
  async getAllProducts(filters = {}) {
    const query = { isActive: true }; // Por defecto solo productos activos

    // Permite sobreescribir isActive (por ejemplo, si un admin quiere ver inactivos)
    if (filters.isActive !== undefined) {
      query.isActive = filters.isActive;
    }

    if (filters.category) {
      query.category = filters.category;
    }

    if (filters.brand) {
      query.brand = filters.brand;
    }

    if (filters.name) {
      query.name = { $regex: filters.name, $options: "i" };
    }

    return await Product.find(query).sort({ name: 1 });
  }

  /**
   * 2. getProductById(id)
   * Busca producto por ID de MongoDB
   * Si no existe, lanza error con mensaje "Product not found" y status 404
   */
  async getProductById(id) {
    const product = await Product.findById(id);
    if (!product) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }
    return product;
  }

  /**
   * 3. createProduct(data)
   * Recibe los datos del body
   * Verifica que el SKU no esté duplicado antes de guardar
   * Retorna el producto creado
   */
  async createProduct(data) {
    if (data.sku) {
      const existingProduct = await Product.findOne({ sku: data.sku });
      if (existingProduct) {
        const error = new Error("SKU already exists");
        error.status = 400; // Bad request
        throw error;
      }
    }
    
    const newProduct = new Product(data);
    return await newProduct.save();
  }

  /**
   * 4. updateProduct(id, data)
   * Actualiza solo los campos enviados (no reemplaza todo el documento)
   * Verifica que el producto exista antes de actualizar
   */
  async updateProduct(id, data) {
    // Primero verificamos que exista
    const product = await Product.findById(id);
    if (!product) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    // Si se está actualizando el SKU, verificamos que no colisione con otro existente
    if (data.sku && data.sku !== product.sku) {
      const existingSku = await Product.findOne({ sku: data.sku });
      if (existingSku) {
        const error = new Error("SKU already exists in another product");
        error.status = 400;
        throw error;
      }
    }

    // Actualizamos con los nuevos datos, runValidators asegura que cumpla el schema
    return await Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  }

  /**
   * 5. deleteProduct(id)
   * Soft delete: cambia isActive a false en vez de eliminar el registro
   * Verifica que el producto exista
   */
  async deleteProduct(id) {
    const product = await Product.findById(id);
    if (!product) {
      const error = new Error("Product not found");
      error.status = 404;
      throw error;
    }

    product.isActive = false;
    return await product.save();
  }

  /**
   * 6. searchProducts(query)
   * Busca por name o description usando regex
   * Solo retorna productos con isActive: true
   */
  async searchProducts(searchQuery) {
    const filter = {
      isActive: true,
      $or: [
        { name: { $regex: searchQuery, $options: "i" } },
        { description: { $regex: searchQuery, $options: "i" } },
      ],
    };

    return await Product.find(filter).sort({ name: 1 });
  }
}

export default new ProductService();
