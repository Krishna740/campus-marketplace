export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import Product from '@/models/Product';
import { successResponse, errorResponse } from '@/utils/api-response';
import { validateEnquiryInput, isValidObjectId } from '@/utils/validation';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request) {
  try {
    await dbConnect();
    const user = await getCurrentUser();
    if (!user) return errorResponse('Please sign in to view your inquiries', 401);

    const { searchParams } = new URL(request.url);

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20', 10)));
    const skip = (page - 1) * limit;

    // A seller only ever sees inquiries about their own listings.
    const query = { ownerId: user._id };

    const productId = searchParams.get('productId');
    if (productId) {
      if (!isValidObjectId(productId)) {
        return errorResponse('Invalid product ID format', 400);
      }
      query.productId = productId;
    }

    const status = searchParams.get('status');
    if (status && status !== 'All') {
      query.status = status;
    }

    const [total, enquiries] = await Promise.all([
      Enquiry.countDocuments(query),
      Enquiry.find(query)
        .populate({
          path: 'productId',
          select: 'title price images status sellerEmail sellerName category',
        })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
    ]);

    const pages = Math.ceil(total / limit) || 1;

    return successResponse(enquiries, {
      pagination: {
        page,
        limit,
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Error fetching enquiries:', error);
    return errorResponse(error.message || 'Failed to fetch enquiries', 500);
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const user = await getCurrentUser();
    if (!user) return errorResponse('Please sign in to contact the seller', 401);

    const body = await request.json();

    const errors = validateEnquiryInput(body);
    if (errors.length > 0) {
      return errorResponse('Validation failed', 400, errors);
    }

    // Verify product exists
    const product = await Product.findById(body.productId);
    if (!product) {
      return errorResponse('Product does not exist', 404);
    }
    if (!product.ownerId) {
      return errorResponse('This listing does not have a registered seller', 400);
    }
    if (product.ownerId.toString() === user._id.toString()) {
      return errorResponse('You cannot send an inquiry to your own listing', 400);
    }

    const newEnquiry = await Enquiry.create({
      productId: body.productId,
      ownerId: product.ownerId,
      buyerId: user._id,
      buyerName: body.buyerName.trim(),
      buyerEmail: body.buyerEmail.trim().toLowerCase(),
      message: body.message.trim(),
      offerPrice:
        body.offerPrice !== undefined && body.offerPrice !== null && body.offerPrice !== ''
          ? Number(body.offerPrice)
          : null,
      status: 'pending',
    });

    return successResponse(newEnquiry, { status: 201 });
  } catch (error) {
    console.error('Error creating enquiry:', error);
    return errorResponse(error.message || 'Failed to create enquiry', 500);
  }
}
