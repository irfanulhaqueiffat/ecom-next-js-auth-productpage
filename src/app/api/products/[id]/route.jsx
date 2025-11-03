import { products } from "@/data/products";
import { NextResponse } from "next/server";

export async function GET(request, { params }) {
  const productId = parseInt(params.id);
  const product = products.find(p => p.id === productId);
  
  if (!product) {
    return new NextResponse("Product not found", { status: 404 });
  }

  return NextResponse.json(product);
}