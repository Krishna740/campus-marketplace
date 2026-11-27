export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Enquiry from '@/models/Enquiry';
import { successResponse, errorResponse } from '@/utils/api-response';
import { isValidObjectId, ALLOWED_ENQUIRY_STATUSES } from '@/utils/validation';
import { getCurrentUser } from '@/lib/auth';

async function requireInquiryOwner(id) {
  const user = await getCurrentUser();
  if (!user) return { error: errorResponse('Please sign in to continue', 401) };

  const enquiry = await Enquiry.findById(id).select('ownerId').lean();
  if (!enquiry) return { error: errorResponse('Enquiry not found', 404) };
  if (!enquiry.ownerId || enquiry.ownerId.toString() !== user._id.toString()) {
    return { error: errorResponse('You do not have permission to manage this inquiry', 403) };
  }
  return { enquiry };
}

export async function PATCH(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid enquiry ID format', 400);
    }

    const { error } = await requireInquiryOwner(id);
    if (error) return error;

    const body = await request.json();
    const { status } = body;

    if (!status || !ALLOWED_ENQUIRY_STATUSES.includes(status)) {
      return errorResponse(
        `Invalid status. Allowed values: ${ALLOWED_ENQUIRY_STATUSES.join(', ')}`,
        400
      );
    }

    const updatedEnquiry = await Enquiry.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true, runValidators: true }
    )
      .populate('productId', 'title price images status')
      .lean();

    if (!updatedEnquiry) {
      return errorResponse('Enquiry not found', 404);
    }

    return successResponse(updatedEnquiry);
  } catch (error) {
    console.error('Error updating enquiry status:', error);
    return errorResponse(error.message || 'Failed to update enquiry status', 500);
  }
}

export async function DELETE(request, { params }) {
  try {
    await dbConnect();
    const { id } = params;

    if (!isValidObjectId(id)) {
      return errorResponse('Invalid enquiry ID format', 400);
    }

    const { error } = await requireInquiryOwner(id);
    if (error) return error;

    const deleted = await Enquiry.findByIdAndDelete(id);
    if (!deleted) {
      return errorResponse('Enquiry not found', 404);
    }

    return successResponse({ message: 'Enquiry deleted successfully', id });
  } catch (error) {
    console.error('Error deleting enquiry:', error);
    return errorResponse(error.message || 'Failed to delete enquiry', 500);
  }
}
