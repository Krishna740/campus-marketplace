import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
      maxlength: [120, 'Title cannot be more than 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
      trim: true,
      maxlength: [2000, 'Description cannot be more than 2000 characters'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide a price'],
      min: [0, 'Price must be a non-negative number'],
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['Books', 'Electronics', 'Furniture', 'Stationery', 'Other'],
    },
    condition: {
      type: String,
      required: [true, 'Please select a condition'],
      enum: ['Like New', 'Good', 'Fair'],
    },
    listingType: {
      type: String,
      enum: ['sale', 'free', 'exchange'],
      default: 'sale',
    },
    images: {
      type: [String],
      default: [],
    },
    sellerName: {
      type: String,
      required: [true, 'Please provide seller name'],
      trim: true,
      maxlength: [100, 'Seller name cannot exceed 100 characters'],
    },
    sellerEmail: {
      type: String,
      required: [true, 'Please provide seller email'],
      trim: true,
      lowercase: true,
    },
    sellerPhone: {
      type: String,
      trim: true,
      default: '',
    },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Listing owner is required'],
    },
    status: {
      type: String,
      enum: ['available', 'reserved', 'sold'],
      default: 'available',
    },
  },
  {
    timestamps: true,
  }
);

// Helpful compound indexes
ProductSchema.index({ ownerId: 1, createdAt: -1 });
ProductSchema.index({ status: 1, createdAt: -1 });
ProductSchema.index({ category: 1, condition: 1, price: 1 });
ProductSchema.index({ title: 'text', description: 'text' });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
