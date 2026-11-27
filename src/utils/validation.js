import mongoose from 'mongoose';

export const ALLOWED_CATEGORIES = ['Books', 'Electronics', 'Furniture', 'Stationery', 'Other'];
export const ALLOWED_CONDITIONS = ['Like New', 'Good', 'Fair'];
export const ALLOWED_LISTING_TYPES = ['sale', 'free', 'exchange'];
export const ALLOWED_PRODUCT_STATUSES = ['available', 'reserved', 'sold'];
export const ALLOWED_ENQUIRY_STATUSES = ['pending', 'accepted', 'rejected'];

export function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id) && String(new mongoose.Types.ObjectId(id)) === id;
}

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^\S+@\S+\.\S+$/.test(email.trim());
}

export function validateProductInput(data, isUpdate = false) {
  const errors = [];

  if (!isUpdate || data.title !== undefined) {
    if (!data.title || typeof data.title !== 'string' || data.title.trim().length === 0) {
      errors.push('Title is required');
    } else if (data.title.trim().length > 120) {
      errors.push('Title cannot exceed 120 characters');
    }
  }

  if (!isUpdate || data.description !== undefined) {
    if (!data.description || typeof data.description !== 'string' || data.description.trim().length === 0) {
      errors.push('Description is required');
    } else if (data.description.trim().length > 2000) {
      errors.push('Description cannot exceed 2000 characters');
    }
  }

  if (!isUpdate || data.price !== undefined) {
    const priceNum = Number(data.price);
    if (isNaN(priceNum) || priceNum < 0) {
      errors.push('Price must be a valid non-negative number');
    }
  }

  if (!isUpdate || data.category !== undefined) {
    if (!ALLOWED_CATEGORIES.includes(data.category)) {
      errors.push(`Category must be one of: ${ALLOWED_CATEGORIES.join(', ')}`);
    }
  }

  if (!isUpdate || data.condition !== undefined) {
    if (!ALLOWED_CONDITIONS.includes(data.condition)) {
      errors.push(`Condition must be one of: ${ALLOWED_CONDITIONS.join(', ')}`);
    }
  }

  if (data.listingType !== undefined && !ALLOWED_LISTING_TYPES.includes(data.listingType)) {
    errors.push(`Listing type must be one of: ${ALLOWED_LISTING_TYPES.join(', ')}`);
  }

  if (!isUpdate || data.sellerName !== undefined) {
    if (!data.sellerName || typeof data.sellerName !== 'string' || data.sellerName.trim().length === 0) {
      errors.push('Seller name is required');
    }
  }

  if (!isUpdate || data.sellerEmail !== undefined) {
    if (!isValidEmail(data.sellerEmail)) {
      errors.push('Valid seller email is required');
    }
  }

  if (data.status !== undefined && !ALLOWED_PRODUCT_STATUSES.includes(data.status)) {
    errors.push(`Status must be one of: ${ALLOWED_PRODUCT_STATUSES.join(', ')}`);
  }

  return errors;
}

export function validateEnquiryInput(data) {
  const errors = [];

  if (!data.productId || !isValidObjectId(data.productId)) {
    errors.push('Valid product ID is required');
  }

  if (!data.buyerName || typeof data.buyerName !== 'string' || data.buyerName.trim().length === 0) {
    errors.push('Buyer name is required');
  }

  if (!isValidEmail(data.buyerEmail)) {
    errors.push('Valid buyer email is required');
  }

  if (!data.message || typeof data.message !== 'string' || data.message.trim().length === 0) {
    errors.push('Message is required');
  }

  if (data.offerPrice !== undefined && data.offerPrice !== null && data.offerPrice !== '') {
    const offer = Number(data.offerPrice);
    if (isNaN(offer) || offer < 0) {
      errors.push('Offer price must be a non-negative number');
    }
  }

  return errors;
}
