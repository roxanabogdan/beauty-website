import React from "react";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  pathname?: string;
  article?: boolean;
  keywords?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image,
  pathname,
  article = false,
  keywords,
}) => {
  // Static site metadata - no GraphQL query needed
  const defaultTitle = "Pure Aesthetic - Clinică de Chirurgie Plastică și Estetică";
  const defaultDescription = "Clinică de chirurgie plastică, oculoplastică, estetică și chirurgia mâinii în Timișoara. Peste 15 ani de experiență în domeniu cu proceduri personalizate și tratamente de calitate.";
  const defaultKeywords = "chirurgie plastică, chirurgie estetică, Timișoara, botox, acid hialuronic, blefaroplastie, lifting, liposucție, chirurgie mâinii, proceduri estetice";
  const author = "Pure Aesthetic Clinic";
  const siteUrl = "https://www.pureaesthetic.ro";
  const twitterUsername = "@pureaesthetic";
  const lang = "ro";
  const locale = "ro_RO";

  const seo = {
    title: title || defaultTitle,
    description: description || defaultDescription,
    keywords: keywords || defaultKeywords,
    image: image ? (image.startsWith("http") ? image : `${siteUrl}${image}`) : undefined,
    url: `${siteUrl}${(pathname || "/").split("?")[0].split("#")[0].replace(/\/+$/, "") || "/"}` + ((pathname || "").endsWith("/") || !pathname ? "" : "/"),
  };

  // Structured data for medical practice
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Pure Aesthetic Clinic",
    description:
      "Clinică de chirurgie plastică, oculoplastică, estetică și chirurgia mâinii în Timișoara",
    url: siteUrl,
    telephone: "+40-0727 784 478", // Replace with actual phone number
    address: {
      "@type": "PostalAddress",
      streetAddress: "Aleea Cristalului 2A",
      addressLocality: "Timișoara",
      addressRegion: "Timișoara",
      postalCode: "300000",
      addressCountry: "RO",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "45.7471",
      longitude: "21.2087",
    },
    openingHours: "Mo-Fr 09:00-18:00",
    medicalSpecialty: [
      "Plastic Surgery",
      "Oculoplastic Surgery",
      "Aesthetic Medicine",
      "Hand Surgery",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Servicii Medicale",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "MedicalProcedure",
            name: "Chirurgie Plastică",
            description: "Proceduri de chirurgie plastică și estetică",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "MedicalProcedure",
            name: "Proceduri Estetice Minim Invazive",
            description: "Botox, acid hialuronic, tratamente cu laser",
          },
        },
      ],
    },
  };

  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      {seo.image && <meta property="og:image" content={seo.image} />}
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content={article ? "article" : "website"} />
      <meta property="og:locale" content={locale} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      {seo.image && <meta name="twitter:image" content={seo.image} />}
      <link rel="canonical" href={seo.url} />
      <meta name="robots" content="index, follow" />
      <meta name="author" content={author} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#7C3AED" />
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </>
  );
};
