import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    // Get URL parameters for pagination
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get("page")) || 1;
    const limit = parseInt(searchParams.get("limit")) || 6;

    // Calculate skip for dummyjson API
    const skip = (page - 1) * limit;

    // Fetch from dummyjson API
    const response = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    const data = await response.json();

    // Return paginated response
    return NextResponse.json({
      status: "success",
      data: {
        products: data.products.map(product => ({
          ...product,
          image: product.thumbnail, // Use thumbnail as main image
          price: product.price // Price in USD from dummyjson
        })),
        pagination: {
          page,
          limit,
          totalProducts: data.total,
          totalPages: Math.ceil(data.total / limit),
          hasMore: skip + limit < data.total,
          nextPage: skip + limit < data.total ? page + 1 : null,
          prevPage: page > 1 ? page - 1 : null
        }
      }
    });
  } catch (error) {
    return NextResponse.json({
      status: "error",
      message: "Failed to fetch products",
      error: error.message
    }, { status: 500 });
  }
}