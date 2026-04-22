import { Suspense } from "react";
import TopBanner from "@/components/layout/TopBanner";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CategorySection from "@/components/home/CategorySection";
import FlashSalesSection from "@/components/home/FlashSalesSection";

function FlashSalesFallback() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-primary rounded-sm animate-pulse" />
        <div className="h-4 w-16 bg-surface rounded animate-pulse" />
      </div>
      <div className="h-8 w-40 bg-surface rounded animate-pulse mb-10" />
      <div className="flex gap-5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="shrink-0 w-56 space-y-3">
            <div className="aspect-square bg-surface rounded animate-pulse" />
            <div className="h-4 bg-surface rounded animate-pulse" />
            <div className="h-4 w-20 bg-surface rounded animate-pulse" />
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <TopBanner />
      <Navbar />
      <main>
        <CategorySection />
        <div className="max-w-7xl mx-auto px-6">
          <hr className="border-border" />
        </div>
        <Suspense fallback={<FlashSalesFallback />}>
          <FlashSalesSection />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
