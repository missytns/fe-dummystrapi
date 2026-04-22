export type NavItem = {
  label: string;
  href: string;
};

export type Category = {
  id: string;
  label: string;
  iconName: string;
};

export type DisplayProduct = {
  id: string;
  name: string;
  priceLabel: string;
  rating: number;
  reviewCount: number;
  imageUrl: string | null;
  imageAlt: string;
};

export type FooterLink = {
  label: string;
  href: string;
};
