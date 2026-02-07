import React from "react";
import HeroSection from "../../Components/Hero";
import ServicesSection from "../../Components/ServicesSection";
import ProductGrid from "../../Components/ProductGrid";
import DropSection from "../../Components/DropSection";
import TrustSection from "../../Components/TrustSection";
import CTASection from "../../Components/CTASection";
import { pageTitle } from "../../helper";

const PLACEHOLDER = {
  sneaker: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  streetwear: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
  accessory: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
  hero: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  hero2: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=1200",
  hero3: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=1200",
  cta: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
};

const heroData = {
  title: "THE DROP IS LIVE.",
  subtitle:
    "GetKickz has been serving the culture since 2006. Curated streetwear and sneaker drops, fast shipping, and a focus on authenticity. No restock promises—just real heat.",
  btnText1: "Shop New Arrivals",
  btnUrl1: "/shop?filter=new",
  btnText2: "View Drops",
  btnUrl2: "/drops",
  funfact: {
    number: "2006",
    text: "Since",
    trustIndicators: [
      { icon: "fa6-solid:shield-check", text: "Verified Authentic" },
      { icon: "fa6-solid:truck-fast", text: "Fast Shipping" },
      { icon: "fa6-solid:lock", text: "Secure Checkout" },
    ],
  },
  box: {
    title: "Limited Quantities",
    subtitle: "Drops sell out. Get on the list for early access and restock alerts.",
    link: "/drops",
  },
  backgrounds: [PLACEHOLDER.hero, PLACEHOLDER.hero2, PLACEHOLDER.hero3],
};

const collectionsData = {
  title: "COLLECTIONS",
  btnText: "Shop All",
  btnUrl: "/shop",
  service: [
    {
      title: "SNEAKERS",
      subtitle: "Premium kicks and limited releases. Authentic only.",
      image: PLACEHOLDER.sneaker,
      link: "/shop?cat=sneakers",
      tags: [
        { label: "New", url: "/shop?filter=new" },
        { label: "Drops", url: "/drops" },
        { label: "Best Sellers", url: "/shop" },
      ],
    },
    {
      title: "STREETWEAR",
      subtitle: "Hoodies, tees, and outerwear. Curated drops only.",
      image: PLACEHOLDER.streetwear,
      link: "/shop?cat=streetwear",
      tags: [
        { label: "Tees", url: "/shop" },
        { label: "Hoodies", url: "/shop" },
        { label: "Jackets", url: "/shop" },
      ],
    },
    {
      title: "ACCESSORIES",
      subtitle: "Caps, bags, and gear. Complete the fit.",
      image: PLACEHOLDER.accessory,
      link: "/shop?cat=accessories",
      tags: [
        { label: "Caps", url: "/shop" },
        { label: "Bags", url: "/shop" },
      ],
    },
    {
      title: "SALE",
      subtitle: "Last chance. Limited sizes and styles.",
      image: PLACEHOLDER.streetwear,
      link: "/shop?filter=sale",
      tags: [
        { label: "Up to 40%", url: "/shop?filter=sale" },
      ],
    },
  ],
};

const productsData = [
  { id: 1, name: "Classic Low Top Sneaker", price: "$145", badge: "New", image: PLACEHOLDER.sneaker },
  { id: 2, name: "Oversized Logo Hoodie", price: "$128", badge: "Restock", image: PLACEHOLDER.streetwear },
  { id: 3, name: "Minimalist Runner", price: "$165", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600" },
  { id: 4, name: "Graphic Tee Box Logo", price: "$58", badge: "New", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600" },
  { id: 5, name: "Chunky Sole Sneaker", price: "$189", badge: "Limited", image: "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=600" },
  { id: 6, name: "Zip-Up Track Jacket", price: "$98", image: PLACEHOLDER.streetwear },
  { id: 7, name: "Leather Sneaker White", price: "$220", badge: "New", image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600" },
  { id: 8, name: "Dad Cap Black", price: "$42", image: PLACEHOLDER.accessory },
  { id: 9, name: "High Top Canvas", price: "$95", badge: "Sale", image: PLACEHOLDER.sneaker },
  { id: 10, name: "Cropped Crewneck", price: "$78", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600" },
  { id: 11, name: "Crossbody Bag", price: "$85", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600" },
  { id: 12, name: "Retro Running Shoe", price: "$155", badge: "Restock", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600" },
];

const ctaData = {
  backgroundImage: PLACEHOLDER.cta,
  title: "AUTHENTIC STREETWEAR. REAL HEAT.",
  buttonText: "Shop New Arrivals",
  buttonUrl: "/shop?filter=new",
};

export default function HomePage() {
  pageTitle("Home");
  return (
    <>
      <HeroSection data={heroData} />
      <TrustSection />
      <ServicesSection data={collectionsData} />
      <ProductGrid products={productsData} title="Best Sellers & New Arrivals" showFilters={true} />
      <DropSection />
      <CTASection data={ctaData} />
    </>
  );
}
