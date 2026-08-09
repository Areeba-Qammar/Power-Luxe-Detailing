import { site, SITE_URL } from "@/config/site";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoWash",
    "@id": SITE_URL,
    name: site.legalName,
    url: SITE_URL,
    image: `${SITE_URL}/og.png`,
    logo: `${SITE_URL}/icon.png`,
    description: site.description,
    telephone: site.phone,
    email: site.email,
    priceRange: "$90 - $299+",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Phoenix",
      addressRegion: "AZ",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    areaServed: site.serviceAreas.map((city) => ({
      "@type": "City",
      name: `${city}, AZ`,
    })),
    sameAs: site.socials.map((s) => s.url),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: String(site.reviews.length),
    },
    review: site.reviews.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: { "@type": "Rating", ratingValue: String(r.stars), bestRating: "5" },
      reviewBody: r.text,
    })),
    makesOffer: site.services.map((s) => ({
      "@type": "Offer",
      name: s.name,
      price: String(s.price),
      priceCurrency: "USD",
      description: s.blurb,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
