import Link from "next/link";
import { getProduks, resolveImageUrl, formatRupiah } from "@/lib/strapi";
import type { DisplayProduct } from "@/types";
import type { StrapiProduk } from "@/lib/strapi";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";
import CountdownTimer from "@/components/ui/CountdownTimer";
import ProductCard from "@/components/ui/ProductCard";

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

export default async function FlashSalesSection() {
  const raw = await getProduks();
  const products = mapToDisplay(raw);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-primary rounded-sm" />
        <span className="text-primary font-semibold text-sm">{"Today's"}</span>
      </div>

      {/* Heading row */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div className="flex flex-wrap items-end gap-8">
          <h2 className="text-3xl font-bold">Flash Sales</h2>
          <CountdownTimer />
        </div>
        <div className="flex gap-2">
          <button
            className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Previous"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <button
            className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Next"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="text-muted text-sm py-10 text-center">
          Belum ada produk dari Strapi.
        </p>
      ) : (
        <div className="flex gap-5 overflow-x-auto pb-2 scrollbar-hide">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}

      <div className="flex justify-center mt-10">
        <Link
          href="/all-products"
          className="px-12 py-3 border border-primary text-primary rounded text-sm font-medium hover:bg-primary hover:text-white transition-colors"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
