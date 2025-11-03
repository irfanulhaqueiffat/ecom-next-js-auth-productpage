import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  try {
    const productId = params.id;
    
    // Fetch single product from dummyjson API
    const response = await fetch(`https://dummyjson.com/products/${productId}`);
    if (!response.ok) throw new Error('Product not found');
    const product = await response.json();

    // Handle 404 from dummyjson
    if (product.message === "Product not found") {
      return NextResponse.json({
        status: "error",
        message: "Product not found"
      }, { status: 404 });
    }

    return NextResponse.json({
      status: "success",
      data: {
        product: {
          ...product,
          image: product.thumbnail, // Use thumbnail as main image
          price: product.price // Price in USD from dummyjson
        }
      }
    });
  } catch (error) {
    return NextResponse.json({
      status: "error",
      message: "Failed to fetch product",
      error: error.message
    }, { status: 500 });
  }
}