import productService from "../services/productService.js";

class ProductController {
  // 1. Llama a getAllProducts con req.query como filtros
  async index(req, res) {
    try {
      const products = await productService.getAllProducts(req.query);
      return res.status(200).json({
        success: true,
        message: "Productos obtenidos correctamente",
        data: products,
        errors: null,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: "Error al obtener los productos",
        data: null,
        errors: [error.message],
      });
    }
  }

  // 2. Llama a getProductById con req.params.id
  async show(req, res) {
    try {
      const product = await productService.getProductById(req.params.id);
      return res.status(200).json({
        success: true,
        message: "Producto obtenido correctamente",
        data: product,
        errors: null,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: "Error al obtener el producto",
        data: null,
        errors: [error.message],
      });
    }
  }

  // Búsqueda por texto
  async search(req, res) {
    try {
      // Usualmente el query viene como req.query.q o req.query.query, vamos a usar req.query.q
      const searchQuery = req.query.q || "";
      const products = await productService.searchProducts(searchQuery);
      return res.status(200).json({
        success: true,
        message: "Búsqueda completada",
        data: products,
        errors: null,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: "Error en la búsqueda de productos",
        data: null,
        errors: [error.message],
      });
    }
  }

  // 3. Llama a createProduct con req.body, responde con status 201
  async store(req, res) {
    try {
      const product = await productService.createProduct(req.body);
      return res.status(201).json({
        success: true,
        message: "Producto creado exitosamente",
        data: product,
        errors: null,
      });
    } catch (error) {
      // Manejar posibles errores de validación de Mongoose
      const status = error.name === "ValidationError" ? 400 : error.status || 500;
      return res.status(status).json({
        success: false,
        message: "Error al crear el producto",
        data: null,
        errors: [error.message],
      });
    }
  }

  // 4. Llama a updateProduct con req.params.id y req.body
  async update(req, res) {
    try {
      const product = await productService.updateProduct(req.params.id, req.body);
      return res.status(200).json({
        success: true,
        message: "Producto actualizado exitosamente",
        data: product,
        errors: null,
      });
    } catch (error) {
      const status = error.name === "ValidationError" ? 400 : error.status || 500;
      return res.status(status).json({
        success: false,
        message: "Error al actualizar el producto",
        data: null,
        errors: [error.message],
      });
    }
  }

  // 5. Llama a deleteProduct con req.params.id
  async destroy(req, res) {
    try {
      const product = await productService.deleteProduct(req.params.id);
      return res.status(200).json({
        success: true,
        message: "Producto eliminado exitosamente",
        data: product,
        errors: null,
      });
    } catch (error) {
      return res.status(error.status || 500).json({
        success: false,
        message: "Error al eliminar el producto",
        data: null,
        errors: [error.message],
      });
    }
  }
}

export default new ProductController();
