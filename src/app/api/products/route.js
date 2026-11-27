export const dynamic = 'force-dynamic';

import dbConnect from '@/lib/mongodb';
import Product from '@/models/Product';
import { successResponse, errorResponse } from '@/utils/api-response';
import { validateProductInput } from '@/utils/validation';
import { getCurrentUser } from '@/lib/auth';

export async function GET(request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);

    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '12', 10)));
    const skip = (page - 1) * limit;

    const query = {};

    // "mine=true" is used by /my-listings and requires a signed-in owner.
    if (searchParams.get('mine') === 'true') {
      const user = await getCurrentUser();
      if (!user) return errorResponse('Please sign in to view your listings', 401);
      query.ownerId = user._id;
    }

    // Keyword search across title and description
    const search = searchParams.get('search');
    if (search && search.trim()) {
      const escaped = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      query.$or = [{ title: regex }, { description: regex }];
    }

    // Category filter
    const category = searchParams.get('category');
    if (category && category !== 'All') {
      query.category = category;
    }

    // Condition filter
    const condition = searchParams.get('condition');
    if (condition && condition !== 'All') {
      query.condition = condition;
    }

    // Status filter
    const status = searchParams.get('status');
    if (status && status !== 'All') {
      query.status = status;
    }

    // Listing type filter
    const listingType = searchParams.get('listingType');
    if (listingType && listingType !== 'All') {
      query.listingType = listingType;
    }

    // Price range filters
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');
    if (minPrice !== null && minPrice !== '' && !isNaN(Number(minPrice))) {
      query.price = { ...(query.price || {}), $gte: Number(minPrice) };
    }
    if (maxPrice !== null && maxPrice !== '' && !isNaN(Number(maxPrice))) {
      query.price = { ...(query.price || {}), $lte: Number(maxPrice) };
    }

    // Sorting
    const sortParam = searchParams.get('sort') || 'newest';
    let sort = { createdAt: -1 };
    if (sortParam === 'price_asc') {
      sort = { price: 1 };
    } else if (sortParam === 'price_desc') {
      sort = { price: -1 };
    } else if (sortParam === 'oldest') {
      sort = { createdAt: 1 };
    }

    const [total, products] = await Promise.all([
      Product.countDocuments(query),
      Product.find(query).sort(sort).skip(skip).limit(limit).lean(),
    ]);

    const pages = Math.ceil(total / limit) || 1;

    return successResponse(products, {
      pagination: {
        page,
        limit,
        total,
        pages,
      },
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    return errorResponse(error.message || 'Failed to fetch products', 500);
  }
}

export async function POST(request) {
  try {
    await dbConnect();
    const user = await getCurrentUser();
    if (!user) return errorResponse('Please sign in to create a listing', 401);

    const body = await request.json();

    // The account email is authoritative, so a caller cannot spoof a seller.
    const input = {
      ...body,
      sellerName: body.sellerName || user.name,
      sellerEmail: user.email,
    };
    const errors = validateProductInput(input);
    if (errors.length > 0) {
      return errorResponse('Validation failed', 400, errors);
    }

    // Sanitize image URLs (array of non-empty strings)
    let images = [];
    if (Array.isArray(body.images)) {
      images = body.images.filter((img) => typeof img === 'string' && img.trim().length > 0);
    } else if (typeof body.imageUrl === 'string' && body.imageUrl.trim().length > 0) {
      images = [body.imageUrl.trim()];
    }

    const newProduct = await Product.create({
      title: body.title.trim(),
      description: body.description.trim(),
      price: Number(body.price),
      category: body.category,
      condition: body.condition,
      listingType: body.listingType || 'sale',
      images,
      sellerName: String(input.sellerName).trim(),
      sellerEmail: user.email,
      sellerPhone: body.sellerPhone ? body.sellerPhone.trim() : '',
      ownerId: user._id,
      status: body.status || 'available',
    });

    return successResponse(newProduct, { status: 201 });
  } catch (error) {
    console.error('Error creating product:', error);
    return errorResponse(error.message || 'Failed to create product', 500);
  }
}
