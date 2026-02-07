import React from "react";
import PageHeading from "../../Components/PageHeading";
import CardSection from "../../Components/CardSection";
import AccordionSection2 from "../../Components/Accordion/AccordionSection2";
import { pageTitle } from "../../helper";

const breadcrumbsData = {
  backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
  title: "FAQs",
  breadcrumbs: [
    { label: "Home", link: "/" },
    { label: "FAQ", active: true },
  ],
};

const cardData = {
  backgroundImage: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=1200",
  tags: ["Streetwear", "Sneakers", "Support"],
  title: "NEED HELP? <br /> WE'RE HERE.",
  buttonLink: "/contact",
};

const faqData = {
  sectionTitle: "SHOPPING & <span>AUTHENTICITY</span>",
  image: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600",
  items: [
    {
      question: "How do I know items are authentic?",
      answer:
        "Every item is verified before it leaves our warehouse. We work only with authorized sources and conduct quality checks. If you ever have a concern, reach out and we'll provide verification details.",
    },
    {
      question: "What are your shipping times?",
      answer:
        "Orders typically ship within 1–2 business days. Domestic delivery is 3–7 business days depending on your location. You'll receive tracking as soon as your order ships.",
    },
    {
      question: "What is your return and exchange policy?",
      answer:
        "Unworn, unwashed items in original packaging can be returned within 30 days for a refund or exchange. Sale items may have different terms—check the product page. Start a return from your account or contact us.",
    },
    {
      question: "How do I get help with sizing?",
      answer:
        "Each product page includes a size guide. If you're between sizes or unsure, contact our support team and we'll recommend a fit based on the item.",
    },
  ],
};

const faqData2 = {
  sectionTitle: "DROPS & <span>ORDERS</span>",
  image: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=600",
  items: [
    {
      question: "How do drops work?",
      answer:
        "We announce drops in advance via email and on the site. Limited quantities are released at a set time. There are no restock promises—when it's gone, it's gone. Sign up for drop alerts to get notified first.",
    },
    {
      question: "When will I be charged for my order?",
      answer:
        "You're charged when your order is placed. We use secure checkout and don't store your full payment details.",
    },
    {
      question: "Do you ship internationally?",
      answer:
        "We currently ship to the US and select international destinations. Shipping costs and delivery times vary by country. Check the shipping section at checkout for your location.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order ships, you'll receive an email with a tracking link. You can also log in to your account to see order status and tracking.",
    },
  ],
};

export default function FaqPage() {
  pageTitle("FAQ");
  return (
    <>
      <PageHeading data={breadcrumbsData} />
      <div className="cs_height_100 cs_height_lg_70" />
      <AccordionSection2 data={faqData} />
      <div className="cs_height_100 cs_height_lg_70" />
      <AccordionSection2 data={faqData2} />
      <div className="cs_height_100 cs_height_lg_70" />
      <CardSection data={cardData} />
    </>
  );
}
