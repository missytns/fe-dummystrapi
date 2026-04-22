import { ChevronDownIcon } from "@/components/ui/Icons";

export default function TopBanner() {
  return (
    <div className="bg-black text-white text-sm py-3 px-6 relative">
      <p className="text-center">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
        <a href="#" className="font-semibold underline underline-offset-2 hover:no-underline">
          ShopNow
        </a>
      </p>
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex items-center gap-1 text-xs cursor-pointer hover:text-gray-300 transition-colors select-none">
        <span>English</span>
        <ChevronDownIcon className="w-3.5 h-3.5" />
      </div>
    </div>
  );
}
