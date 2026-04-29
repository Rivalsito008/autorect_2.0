import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    stock: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Motor",
        "Frenos",
        "Suspensión",
        "Transmisión",
        "Eléctrico",
        "Carrocería",
        "Lubricantes",
        "Otros",
      ],
    },
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    compatibleWith: {
      type: [String],
    },
    sku: {
      type: String,
      required: true,
      unique: true,
    },
    imageUrl: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Product", productSchema);
