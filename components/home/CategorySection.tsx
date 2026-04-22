import { categories } from "@/lib/data";
import {
  PhoneIcon,
  ComputerIcon,
  WatchIcon,
  CameraIcon,
  HeadphonesIcon,
  GamingIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/ui/Icons";

const ICON_MAP = {
  phone: PhoneIcon,
  computer: ComputerIcon,
  watch: WatchIcon,
  camera: CameraIcon,
  headphones: HeadphonesIcon,
  gaming: GamingIcon,
} as const;

export default function CategorySection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      {/* Section label */}
      <div className="flex items-center gap-4 mb-5">
        <div className="w-5 h-10 bg-primary rounded-sm" />
        <span className="text-primary font-semibold text-sm">Categories</span>
      </div>

      {/* Heading + arrows */}
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold">Browse By Category</h2>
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

      {/* Category cards */}
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {categories.map((cat) => {
          const Icon = ICON_MAP[cat.iconName as keyof typeof ICON_MAP];
          return (
            <button
              key={cat.id}
              className="flex flex-col items-center justify-center gap-3 py-6 px-3 rounded border transition-colors bg-white text-black border-border hover:bg-primary hover:text-white hover:border-primary cursor-pointer"
            >
              {Icon && <Icon className="w-9 h-9" />}
              <span className="text-sm font-medium whitespace-nowrap">{cat.label}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
