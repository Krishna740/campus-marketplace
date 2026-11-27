import mongoose from 'mongoose';

const EnquirySchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Product reference is required'],
    },
    buyerName: {
      type: String,
      required: [true, 'Please provide buyer name'],
      trim: true,
      maxlength: [100, 'Buyer name cannot exceed 100 characters'],
    },
    buyerEmail: {
      type: String,
      required: [true, 'Please provide buyer email'],
      trim: true,
      lowercase: true,
    },
    message: {
      type: String,
      required: [true, 'Please provide a message'],
      trim: true,
      maxlength: [1000, 'Message cannot exceed 1000 characters'],
    },
    offerPrice: {
      type: Number,
      min: [0, 'Offer price must be a non-negative number'],
      default: null,
    },
    // The seller who owns the listing this enquiry belongs to.
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Listing owner is required'],
    },
    // The signed-in buyer who submitted the enquiry.
    buyerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

EnquirySchema.index({ productId: 1, createdAt: -1 });
EnquirySchema.index({ ownerId: 1, createdAt: -1 });
EnquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Enquiry || mongoose.model('Enquiry', EnquirySchema);
