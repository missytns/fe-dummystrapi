import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { getProduks, resolveImageUrl, formatRupiah } from "@/lib/strapi";
import type { StrapiProduk } from "@/lib/strapi";
import type { DisplayProduct } from "@/types";

const RATINGS = [4, 4.5, 5, 4, 4.5, 4, 5];
const REVIEW_COUNTS = [88, 75, 99, 65, 120, 54, 80];

function mapToDisplay(produks: StrapiProduk[]): DisplayProduct[] {
  return produks.map((p, i) => {
    const image = resolveImageUrl(p.gambarUtama);
    return {
      id: p.documentId,
      name: p.namaProduk,
      priceLabel: formatRupiah(p.harga),
      rating: RATINGS[i % RATINGS.length],
      reviewCount: REVIEW_COUNTS[i % REVIEW_COUNTS.length],
      imageUrl: image.src,
      imageAlt: image.alt,
    };
  });
}

async function ProductGrid() {
  const raw = await getProduks();
  const products = mapToDisplay(raw);

  if (products.length === 0) {
    return (
      <p className="text-muted text-sm py-20 text-center col-span-full">
        Belum ada produk dari Strapi.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} className="w-full" />
      ))}
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="space-y-3">
          <div className="aspect-square bg-surface rounded animate-pulse" />
          <div className="h-4 bg-surface rounded animate-pulse" />
          <div className="h-4 w-20 bg-surface rounded animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export default function AllProductsPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-5 h-10 bg-primary rounded-sm" />
          <h1 className="text-3xl font-bold">All Products</h1>
        </div>
        <Suspense fallback={<ProductGridSkeleton />}>
          <ProductGrid />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
