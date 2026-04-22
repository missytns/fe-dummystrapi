import Link from "next/link";
import { navItems } from "@/lib/data";
import { SearchIcon, HeartIcon, CartIcon } from "@/components/ui/Icons";

export default function Navbar() {
  return (
    <header className="border-b border-border bg-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-10">
        <Link href="/" className="text-2xl font-bold text-black shrink-0">
          Exclusive
        </Link>

        <nav className="flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-black hover:text-primary border-b border-transparent hover:border-black pb-0.5 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex-1 flex justify-end">
          <div className="flex items-center bg-surface rounded px-3 py-2 gap-2 w-60">
            <input
              type="text"
              placeholder="What are you looking for?"
              className="bg-transparent text-sm outline-none flex-1 placeholder:text-muted"
            />
            <button className="text-black hover:text-primary transition-colors shrink-0" aria-label="Search">
              <SearchIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <button className="text-black hover:text-primary transition-colors" aria-label="Wishlist">
            <HeartIcon className="w-5 h-5" />
          </button>
          <button className="text-black hover:text-primary transition-colors" aria-label="Cart">
            <CartIcon className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
