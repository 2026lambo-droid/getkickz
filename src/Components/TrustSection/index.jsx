import React from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

const items = [
  { icon: "fa6-solid:shield-check", title: "Verified Authentic" },
  { icon: "fa6-solid:truck-fast", title: "Fast Shipping" },
  { icon: "fa6-solid:lock", title: "Secure Checkout" },
  { icon: "fa6-solid:headset", title: "Top-rated Support" },
];

export default function TrustSection() {
  return (
    <section className="cs_trust_section">
      <div className="container">
        <div className="cs_trust_grid">
          {items.map((item, index) => (
            <div
              key={index}
              className="cs_trust_item"
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <div className="cs_trust_icon" aria-hidden="true">
                <Icon icon={item.icon} width={28} height={28} />
              </div>
              <span className="cs_trust_title">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
