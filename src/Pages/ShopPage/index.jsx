import React from "react";
import PageHeading from "../../Components/PageHeading";
import ProductGrid from "../../Components/ProductGrid";
import { pageTitle } from "../../helper";

const PLACEHOLDER = {
  sneaker: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  streetwear: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600",
  accessory: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
};

const allProducts = [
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
  { id: 13, name: "Cargo Pants Black", price: "$112", image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600" },
  { id: 14, name: "Platform Sneaker", price: "$175", badge: "New", image: PLACEHOLDER.sneaker },
  { id: 15, name: "Mesh Panel Hoodie", price: "$88", image: PLACEHOLDER.streetwear },
  { id: 16, name: "Leather Belt", price: "$65", image: PLACEHOLDER.accessory },
];

const breadcrumbsData = {
  backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  title: "SHOP",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "Shop", active: true },
  ],
};

export default function ShopPage() {
  pageTitle("Shop");
  return (
    <>
      <PageHeading data={breadcrumbsData} />
      <ProductGrid products={allProducts} title="Shop All" showFilters={true} />
    </>
  );
}
