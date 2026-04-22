const BASE_URL = "https://stable-garden-bbf3498265.strapiapp.com";

// --- Raw Strapi shapes ---

type StrapiTextNode = { text?: string };
type StrapiParagraphNode = { children?: StrapiTextNode[] };
type StrapiImageFormat = { url?: string };

type StrapiImageData = {
  url?: string;
  alternativeText?: string | null;
  formats?: {
    medium?: StrapiImageFormat;
    small?: StrapiImageFormat;
    thumbnail?: StrapiImageFormat;
  };
};

export type StrapiProduk = {
  id: number;
  documentId: string;
  namaProduk: string;
  harga: number;
  slug: string;
  deskripsi?: StrapiParagraphNode[];
  gambarUtama?:
    | StrapiImageData
    | { data?: { attributes?: StrapiImageData } | null }
    | null;
};

type StrapiListResponse<T> = { data: T[] };

// --- Helpers ---

export function resolveImageUrl(gambar: StrapiProduk["gambarUtama"]): {
  src: string | null;
  alt: string;
} {
  let img: StrapiImageData | null = null;

  if (gambar && "data" in gambar) {
    img = gambar.data?.attributes ?? null;
  } else if (gambar) {
    img = gambar as StrapiImageData;
  }

  if (!img) return { src: null, alt: "Product image" };

  const raw =
    img.formats?.medium?.url ??
    img.formats?.small?.url ??
    img.formats?.thumbnail?.url ??
    img.url;

  if (!raw) return { src: null, alt: img.alternativeText ?? "Product image" };

  const src = raw.startsWith("http") ? raw : `${BASE_URL}${raw}`;
  return { src, alt: img.alternativeText ?? "Product image" };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

// --- API ---

export async function getProduks(): Promise<StrapiProduk[]> {
  const res = await fetch(`${BASE_URL}/api/produks?populate=*`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Strapi error ${res.status}: ${res.statusText}`);
  }

  const payload = (await res.json()) as StrapiListResponse<StrapiProduk>;
  return payload.data ?? [];
}
