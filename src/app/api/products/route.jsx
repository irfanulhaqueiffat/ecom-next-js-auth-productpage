import { products } from "@/data/products";
import { NextResponse } from "next/server";

const MAX_LIMIT = 12; // Maximum items per page
const DEFAULT_LIMIT = 6; // Default items per page
const DEFAULT_PAGE = 1;

export async function GET(request) {
  try {
    // Get and validate URL parameters
    const { searchParams } = new URL(request.url);
    let page = parseInt(searchParams.get("page")) || DEFAULT_PAGE;
    let limit = parseInt(searchParams.get("limit")) || DEFAULT_LIMIT;

    // Validate page and limit
    if (page < 1) page = DEFAULT_PAGE;
    if (limit < 1) limit = DEFAULT_LIMIT;
    if (limit > MAX_LIMIT) limit = MAX_LIMIT;

    // Calculate pagination values
    const totalProducts = products.length;
    const totalPages = Math.ceil(totalProducts / limit);

    // Validate page against total pages
    if (page > totalPages) page = totalPages;

    const start = (page - 1) * limit;
    const end = start + limit;

    // Get paginated products
    const paginatedProducts = products.slice(start, end);

    // Return paginated response
    return NextResponse.json({
      status: "success",
      data: {
        products: paginatedProducts,
        pagination: {
          page,
          limit,
          totalProducts,
          totalPages,
          hasMore: end < totalProducts,
          nextPage: end < totalProducts ? page + 1 : null,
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
