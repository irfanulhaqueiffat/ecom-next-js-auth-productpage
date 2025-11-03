'use client';

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function ProductPage({ params }) {
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!params?.id) return;

    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://dummyjson.com/products/${productId}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        
        if (data.status === "success" && data.data?.product) {
          const productData = data.data.product;
          // Ensure images array exists
          if (!productData.images) {
            productData.images = [productData.image];
          }
          setProduct(productData);
        } else {
          throw new Error(data.message || 'Product not found');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [params?.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-50 py-12">
        <main className="mx-auto max-w-4xl px-6">
          <div className="animate-pulse">
            <div className="h-4 bg-zinc-200 w-24 mb-6 rounded" />
            <div className="bg-white rounded-lg p-6 shadow">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="lg:w-1/2 h-80 bg-zinc-200 rounded-md" />
                <div className="lg:w-1/2">
                  <div className="h-8 bg-zinc-200 w-3/4 rounded mb-4" />
                  <div className="h-4 bg-zinc-200 w-full rounded mb-4" />
                  <div className="h-6 bg-zinc-200 w-24 rounded mb-4" />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 py-12">
        <main className="mx-auto max-w-4xl px-6">
          <div className="mb-6">
            <Link href="/home" className="text-sm text-zinc-600 hover:underline">
              ← Back to home
            </Link>
          </div>
          <div className="bg-red-50 text-red-500 p-4 rounded-lg">
            Error: {error}
          </div>
        </main>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="min-h-screen bg-zinc-50 py-12">
      <main className="mx-auto max-w-4xl px-6">
        <div className="mb-6">
          <Link href="/home" className="text-sm text-zinc-600 hover:underline">
            ← Back to home
          </Link>
        </div>

        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-1/2">
              <div className="relative h-96 w-full bg-zinc-100 rounded-md overflow-hidden">
                <Image 
                  src={product.images?.[selectedImage] || product.image} 
                  alt={product.title || 'Product image'} 
                  fill
                  className="object-contain"
                  priority
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              {product.images && product.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 mt-4">
                  {product.images.slice(0, 4).map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImage(idx)}
                      className={`relative h-20 bg-zinc-100 rounded-md overflow-hidden ${
                        selectedImage === idx ? 'ring-2 ring-black' : ''
                      }`}
                    >
                      <Image 
                        src={img}
                        alt={`${product.title} - ${idx + 1}`} 
                        fill
                        className="object-cover"
                        sizes="25vw"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="lg:w-1/2">
              <div className="text-sm text-zinc-500 uppercase tracking-wide mb-1">
                {product.category}
              </div>
              <h1 className="text-2xl font-semibold mb-2">{product.title}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center text-yellow-400">
                  {"★".repeat(Math.round(product.rating))}
                  {"☆".repeat(5 - Math.round(product.rating))}
                </div>
                <span className="text-sm text-zinc-600">({product.rating} rating)</span>
              </div>
              <p className="text-zinc-600 mb-6">{product.description}</p>
              <div className="flex items-center gap-3 mb-6">
                <div className="text-3xl font-bold">${product.price}</div>
                {product.discountPercentage > 0 && (
                  <div className="text-green-600 font-medium">
                    {Math.round(product.discountPercentage)}% OFF
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-zinc-600">
                  <span className="font-medium">Brand:</span> {product.brand}
                </div>
                <div className="flex items-center gap-2 text-sm text-zinc-600">
                  <span className="font-medium">Stock:</span> {product.stock} units
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button className="flex-1 rounded-md bg-black text-white px-4 py-3 font-medium hover:bg-black/90 transition">
                  Add to cart
                </button>
                <button className="rounded-md border px-4 py-3 hover:bg-zinc-50 transition">
                  ♡ Wishlist
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}