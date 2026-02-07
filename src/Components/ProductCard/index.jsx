import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { image, name, price, badge, slug = "/shop" } = product;
  return (
    <div className="cs_product_card">
      <Link to={slug} className="cs_product_card_image_wrap" aria-label={`View ${name}`}>
        <img src={image} alt={name} className="cs_product_card_image" />
        {badge && (
          <span className={`cs_product_card_badge cs_badge_${badge.toLowerCase().replace(/\s/g, "_")}`}>
            {badge}
          </span>
        )}
        <span className="cs_product_card_quick_add">Quick Add</span>
      </Link>
      <div className="cs_product_card_info">
        <h3 className="cs_product_card_name">
          <Link to={slug}>{name}</Link>
        </h3>
        <p className="cs_product_card_price">{price}</p>
      </div>
    </div>
  );
}
