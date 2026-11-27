export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import { successResponse, errorResponse } from '@/utils/api-response';
import { isValidObjectId, ALLOWED_PRODUCT_STATUSES } from '@/utils/validation';
import { getCurrentUser } from '@/lib/auth';

export async function PATCH(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid product ID format', 400);
    }

    const user = await getCurrentUser();
    if (!user) return errorResponse('Please sign in to continue', 401);

    const product = await Product.findById(id).select('ownerId').lean();
    if (!product) return errorResponse('Product not found', 404);
    if (!product.ownerId || product.ownerId.toString() !== user._id.toString()) {
      return errorResponse('You do not have permission to modify this listing', 403);
    }

    const body = await request.json();
    const { status } = body;

    if (!status || !ALLOWED_PRODUCT_STATUSES.includes(status)) {
      return errorResponse(
        `Invalid status. Allowed values: ${ALLOWED_PRODUCT_STATUSES.join(', ')}`,
        400
      );
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true, runValidators: true }
    ).lean();

    if (!updatedProduct) {
      return errorResponse('Product not found', 404);
    }

    return successResponse(updatedProduct);
  } catch (error) {
    console.error('Error updating product status:', error);
    return errorResponse(error.message || 'Failed to update product status', 500);
  }
}
