import React, { useState } from "react";
import ProductCard from "../ProductCard";
import { Link } from "react-router-dom";

const MOCK_FILTERS = {
  category: ["All", "Sneakers", "Streetwear", "Accessories"],
  sort: ["Newest", "Price: Low to High", "Price: High to Low", "Best Sellers"],
};

export default function ProductGrid({ products, title = "Shop", showFilters = true }) {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Newest");

  return (
    <section className="cs_product_grid_section">
      <div className="container">
        <div className="cs_section_heading cs_style_3 cs_mb_40">
          <h2 className="cs_section_title cs_fs_48 cs_bold cs_heading_color">{title}</h2>
          {showFilters && (
            <div className="cs_product_filters">
              <div className="cs_filter_group">
                <label className="cs_filter_label">Category</label>
                <select
                  className="cs_filter_select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  aria-label="Filter by category"
                >
                  {MOCK_FILTERS.category.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="cs_filter_group">
                <label className="cs_filter_label">Sort</label>
                <select
                  className="cs_filter_select"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort products"
                >
                  {MOCK_FILTERS.sort.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <Link to="/shop" className="cs_btn cs_style_2 cs_bold cs_heading_color">
                View All
              </Link>
            </div>
          )}
        </div>
        <div className="cs_product_grid">
          {products.map((product, index) => (
            <ProductCard key={product.id || index} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
