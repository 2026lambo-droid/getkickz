import React from "react";
import PageHeading from "../../Components/PageHeading";
import AboutUs from "../../Components/Aboutus";
import ValueSection from "../../Components/ValueSection";
import FeatureSection from "../../Components/FeatureSection";
import CardSection from "../../Components/CardSection";
import { pageTitle } from "../../helper";

const breadcrumbsData = {
  backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  title: "ABOUT",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "About", active: true },
  ],
};

const aboutUsData = {
  title: "CULTURE-DRIVEN <br><span>STREETWEAR</span> <br>SINCE 2006",
  introduction:
    "GetKickz was founded in 2006 with a simple mission: bring authentic streetwear and sneakers to the community. We're not a faceless retailer—we're part of the culture, curating drops and building a space where real heat meets real people.",
  introduction1:
    "From limited sneaker releases to exclusive apparel drops, we focus on authenticity, fast shipping, and a no-BS approach. No restock promises. No hype for hype's sake. Just curated product and a community that's been with us since day one.",
  video: {
    videoUrl: "https://www.youtube.com/embed/9bZkp7q19f0",
    backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800",
  },
  cta: {
    backgroundImage: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=800",
    buttonUrl: "/shop",
    buttonText: "Shop Now",
  },
};

const valueData = {
  sectionTitle: "VALUES",
  values: [
    { text: "Authentic Only" },
    { text: "Community First" },
    { text: "Curated Drops" },
    { text: "Fast Shipping" },
  ],
};

const featureData = {
  sectionTitle: "WHY <span>GETKICKZ</span>",
  buttonText: "Shop New Arrivals",
  buttonUrl: "/shop?filter=new",
  image: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=600",
  features: [
    {
      icon: "fa6-solid:shield-check",
      title: "Verified Authentic",
      description:
        "Every item is verified before it ships. We don't do fakes—period.",
    },
    {
      icon: "fa6-solid:truck-fast",
      title: "Fast Shipping",
      description:
        "Quick turnaround and reliable delivery so you get your gear when it matters.",
    },
    {
      icon: "fa6-solid:calendar-check",
      title: "Curated Drops",
      description:
        "Limited quantities, no restock promises. We drop what we believe in.",
    },
    {
      icon: "fa6-solid:users",
      title: "Community First",
      description:
        "Since 2006 we've been building a community around real streetwear and sneaker culture.",
    },
  ],
};

const cardData = {
  backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  tags: ["Streetwear", "Sneakers", "Since 2006"],
  title: "READY TO SHOP? <br /> NEW ARRIVALS ARE LIVE.",
  buttonLink: "/shop?filter=new",
};

export default function AboutPage() {
  pageTitle("About");
  return (
    <>
      <PageHeading data={breadcrumbsData} />
      <AboutUs data={aboutUsData} />
      <div className="cs_heading_bg cs_white_color">
        <ValueSection data={valueData} />
        <FeatureSection data={featureData} />
      </div>
      <CardSection data={cardData} />
    </>
  );
}
