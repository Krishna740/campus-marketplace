export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Enquiry from '@/models/Enquiry';
import { successResponse, errorResponse } from '@/utils/api-response';
import { isValidObjectId, validateProductInput } from '@/utils/validation';
import { getCurrentUser } from '@/lib/auth';

async function requireOwner(id) {
  const user = await getCurrentUser();
  if (!user) return { error: errorResponse('Please sign in to continue', 401) };

  const product = await Product.findById(id).lean();
  if (!product) return { error: errorResponse('Product not found', 404) };
  if (!product.ownerId || product.ownerId.toString() !== user._id.toString()) {
    return { error: errorResponse('You do not have permission to modify this listing', 403) };
  }
  return { product, user };
}

export async function GET(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid product ID format', 400);
    }

    const product = await Product.findById(id).lean();
    if (!product) {
      return errorResponse('Product not found', 404);
    }

    return successResponse(product);
  } catch (error) {
    console.error('Error fetching product by id:', error);
    return errorResponse(error.message || 'Failed to fetch product', 500);
  }
}

export async function PUT(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid product ID format', 400);
    }

    const { error, user } = await requireOwner(id);
    if (error) return error;

    const body = await request.json();
    const errors = validateProductInput(body, true);
    if (errors.length > 0) {
      return errorResponse('Validation failed', 400, errors);
    }

    const updateData = {};
    if (body.title !== undefined) updateData.title = body.title.trim();
    if (body.description !== undefined) updateData.description = body.description.trim();
    if (body.price !== undefined) updateData.price = Number(body.price);
    if (body.category !== undefined) updateData.category = body.category;
    if (body.condition !== undefined) updateData.condition = body.condition;
    if (body.listingType !== undefined) updateData.listingType = body.listingType;
    if (body.images !== undefined) updateData.images = body.images;
    if (body.sellerName !== undefined) updateData.sellerName = body.sellerName.trim();
    if (body.sellerEmail !== undefined) updateData.sellerEmail = body.sellerEmail.trim().toLowerCase();
    if (body.sellerPhone !== undefined) updateData.sellerPhone = body.sellerPhone.trim();
    if (body.status !== undefined) updateData.status = body.status;

    // Keep the verified account email as the canonical seller contact.
    updateData.sellerEmail = user.email;

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedProduct) {
      return errorResponse('Product not found', 404);
    }

    return successResponse(updatedProduct);
  } catch (error) {
    console.error('Error updating product:', error);
    return errorResponse(error.message || 'Failed to update product', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid product ID format', 400);
    }

    const { error } = await requireOwner(id);
    if (error) return error;

    const deletedProduct = await Product.findByIdAndDelete(id).lean();
    if (!deletedProduct) {
      return errorResponse('Product not found', 404);
    }

    // Cascade delete associated enquiries
    await Enquiry.deleteMany({ productId: id });

    return successResponse({
      message: 'Product and associated enquiries deleted successfully',
      id,
    });
  } catch (error) {
    console.error('Error deleting product:', error);
    return errorResponse(error.message || 'Failed to delete product', 500);
  }
}
