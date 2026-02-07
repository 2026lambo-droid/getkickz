import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function DropSection() {
  const [email, setEmail] = useState("");
  const nextDropDate = "February 15, 2026";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      // Mock: could wire to newsletter API
      setEmail("");
    }
  };

  return (
    <section className="cs_drop_section cs_heading_bg cs_white_color">
      <div className="container">
        <div className="cs_drop_in">
          <h2 className="cs_drop_title cs_fs_64 cs_bold cs_white_color cs_mb_16">
            NEXT DROP
          </h2>
          <p className="cs_drop_date cs_fs_24 cs_white_color cs_opacity_7_5 cs_mb_24">
            {nextDropDate}
          </p>
          <p className="cs_drop_sub cs_fs_18 cs_white_color cs_opacity_7_5 cs_mb_40">
            Limited quantities. No restock promises. Get notified first.
          </p>
          <form onSubmit={handleSubmit} className="cs_drop_form">
            <input
              type="email"
              placeholder="Email for drop alerts"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="cs_drop_input"
              aria-label="Email for drop alerts"
              required
            />
            <button type="submit" className="cs_btn cs_style_1 cs_bold cs_heading_color cs_white_bg" aria-label="Notify me of drops">
              Notify Me
            </button>
          </form>
          <Link to="/drops" className="cs_drop_link cs_white_color cs_fs_16 cs_mt_24">
            View all drops →
          </Link>
        </div>
      </div>
    </section>
  );
}
