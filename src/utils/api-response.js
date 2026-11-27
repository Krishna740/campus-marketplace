import { NextResponse } from 'next/server';

export function successResponse(data, { pagination, status = 200 } = {}) {
  const body = {
    success: true,
    data,
  };
  if (pagination !== undefined) {
    body.pagination = pagination;
  }
  return NextResponse.json(body, { status });
}

export function errorResponse(message, status = 400, details = null) {
  const body = {
    success: false,
    error: {
      message,
      ...(details ? { details } : {}),
    },
  };
  return NextResponse.json(body, { status });
}
