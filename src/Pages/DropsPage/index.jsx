import React from "react";
import PageHeading from "../../Components/PageHeading";
import DropSection from "../../Components/DropSection";
import { pageTitle } from "../../helper";

const breadcrumbsData = {
  backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  title: "DROPS",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "Drops", active: true },
  ],
};

export default function DropsPage() {
  pageTitle("Drops");
  return (
    <>
      <PageHeading data={breadcrumbsData} />
      <div className="cs_height_60" />
      <DropSection />
      <div className="cs_height_80" />
    </>
  );
}
