export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import Enquiry from '@/models/Enquiry';
import { successResponse, errorResponse } from '@/utils/api-response';
import { getCurrentUser } from '@/lib/auth';

export async function GET() {
  try {
    await dbConnect();
    const user = await getCurrentUser();
    if (!user) return errorResponse('Please sign in to view your dashboard', 401);

    const mine = { ownerId: user._id };
    const minePending = { ownerId: user._id, status: 'pending' };

    const [totalListings, available, reserved, sold, pendingEnquiries, recentListings, recentEnquiries] =
      await Promise.all([
        Product.countDocuments(mine),
        Product.countDocuments({ ...mine, status: 'available' }),
        Product.countDocuments({ ...mine, status: 'reserved' }),
        Product.countDocuments({ ...mine, status: 'sold' }),
        Enquiry.countDocuments(minePending),
        Product.find(mine).sort({ createdAt: -1 }).limit(5).lean(),
        Enquiry.find(mine)
          .populate('productId', 'title price images status')
          .sort({ createdAt: -1 })
          .limit(5)
          .lean(),
      ]);

    return successResponse({
      totalListings,
      available,
      reserved,
      sold,
      pendingEnquiries,
      recentListings,
      recentEnquiries,
    });
  } catch (error) {
    console.error('Error fetching dashboard metrics:', error);
    return errorResponse(error.message || 'Failed to fetch dashboard data', 500);
  }
}
