import { rentalListing } from "../rentalData";
import { siteUrl } from "../siteAssets";

export function rentalJsonLd() {
  const pageUrl = `${siteUrl}/rental`;
  const images = rentalListing.photos.map((photo) => `${siteUrl}${photo.src}`);

  return {
    "@context": "https://schema.org",
    "@type": "VacationRental",
    name: rentalListing.title,
    description: `${rentalListing.summary} ${rentalListing.extended}`.trim(),
    url: pageUrl,
    image: images,
    containedInPlace: {
      "@type": "Residence",
      name: rentalListing.building,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Accra",
        addressRegion: "Greater Accra Region",
        addressCountry: "GH",
        streetAddress: "East Legon",
      },
    },
    numberOfRooms: rentalListing.capacity.bedrooms,
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: rentalListing.capacity.guests,
      unitText: "guests",
    },
    amenityFeature: [...rentalListing.amenities, ...rentalListing.buildingAmenities].map(
      (name) => ({
        "@type": "LocationFeatureSpecification",
        name,
        value: true,
      }),
    ),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rentalListing.rating.average,
      reviewCount: rentalListing.rating.count,
      bestRating: 5,
    },
    sameAs: [rentalListing.links.airbnb],
    contactPoint: rentalListing.whatsapp.map((entry) => ({
      "@type": "ContactPoint",
      contactType: "reservations",
      telephone: entry.e164,
      url: entry.href,
      availableLanguage: ["English"],
      areaServed: entry.label,
    })),
  };
}