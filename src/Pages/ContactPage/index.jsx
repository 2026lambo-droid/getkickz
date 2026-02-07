import React from "react";
import PageHeading from "../../Components/PageHeading";
import ContactSection from "../../Components/Contact";
import CardSection from "../../Components/CardSection";
import { pageTitle } from "../../helper";

export default function ContactPage() {
  const breadcrumbsData = {
    backgroundImage: "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=1200",
    title: "CONTACT",
    breadcrumbs: [
      { label: "Home", link: "/" },
      { label: "Contact", active: true },
    ],
  };

  const contactData = {
    mapTitle: "GET IN <span>TOUCH</span>",
    sectionTitle: "CONTACT <span>US</span>",
    contactList: [
      { label: "EMAIL", value: "support@getkickz.com" },
      { label: "CUSTOMER SERVICE", value: "Mon–Fri, 9am–6pm EST" },
    ],
    locationUrl: "https://www.google.com/maps?q=New+York,+NY&output=embed",
    formButtonText: "Send Message",
  };

  const cardData = {
    backgroundImage: "https://images.unsplash.com/photo-1606107557195-0e29a4b0b4aa?w=1200",
    tags: ["Streetwear", "Sneakers", "Drops"],
    title: "SHOP THE LATEST <br /> DROPS",
    buttonLink: "/shop",
  };

  pageTitle("Contact");
  return (
    <>
      <PageHeading data={breadcrumbsData} />
      <ContactSection data={contactData} />
      <CardSection data={cardData} />
    </>
  );
}
