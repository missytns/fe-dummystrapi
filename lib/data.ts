import type { NavItem, Category, FooterLink } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  // { label: "Contact", href: "/" },
  // { label: "About", href: "/" },
  { label: "Sign In", href: "/signin" },
];

export const categories: Category[] = [
  { id: "phones", label: "Phones", iconName: "phone" },
  { id: "computers", label: "Computers", iconName: "computer" },
  { id: "smartwatch", label: "SmartWatch", iconName: "watch" },
  { id: "camera", label: "Camera", iconName: "camera" },
  { id: "headphones", label: "HeadPhones", iconName: "headphones" },
  { id: "gaming", label: "Gaming", iconName: "gaming" },
];


export const accountLinks: FooterLink[] = [
  { label: "My Account", href: "#" },
  { label: "Login / Register", href: "#" },
  { label: "Cart", href: "#" },
  { label: "Wishlist", href: "#" },
  { label: "Shop", href: "#" },
];

export const quickLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms Of Use", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Contact", href: "#" },
];
