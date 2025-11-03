'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    hasMore: false
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async (page = 1) => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/products?page=${page}&limit=6`);
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      if (data.status === "success") {
        setProducts(data.data.products);
        setPagination(data.data.pagination);
      } else {
        throw new Error(data.message || 'Failed to fetch products');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <p className="text-red-500">Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-black py-12">
      <main className="w-full max-w-5xl px-6">
        <section className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-semibold">Featured products</h1>
            <p className="text-sm text-zinc-600">Page {pagination.page} of {pagination.totalPages}</p>
          </div>
        </section>

        {isLoading ? (
          // Loading skeleton
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((id) => (
              <div key={id} className="animate-pulse">
                <div className="h-40 bg-zinc-200 rounded-md mb-4" />
                <div className="h-4 bg-zinc-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-zinc-200 rounded w-1/2" />
              </div>
            ))}
          </section>
        ) : (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className="block rounded-lg border bg-white p-4 shadow-sm hover:shadow-md transition"
                >
                  <div className="relative h-48 w-full bg-zinc-100 rounded-md mb-4 overflow-hidden">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <div className="absolute top-2 right-2 bg-black/80 text-white px-2 py-1 rounded-full text-xs">
                      {product.category}
                    </div>
                  </div>
                  <h3 className="text-lg font-medium truncate">{product.title}</h3>
                  <p className="text-sm text-zinc-600 mt-2 line-clamp-2">{product.description}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">${product.price}</span>
                      {product.discountPercentage > 0 && (
                        <span className="text-xs text-green-600 font-medium">
                          {Math.round(product.discountPercentage)}% off
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-zinc-500">★ {product.rating}</span>
                      <span className="text-sm text-zinc-500">View</span>
                    </div>
                  </div>
                </Link>
              ))}
            </section>

            {/* Pagination controls */}
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                onClick={() => fetchProducts(pagination.page - 1)}
                disabled={pagination.page === 1}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50"
              >
                Previous
              </button>
              <span className="text-sm text-zinc-600">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              <button
                onClick={() => fetchProducts(pagination.page + 1)}
                disabled={!pagination.hasMore}
                className="px-4 py-2 border rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
