import Link from "next/link";
import BrandLogo from "../BrandLogo";
import SiteHeader, { type NavLink } from "../SiteHeader";
import { brand } from "../siteAssets";
import { rentalListing } from "../rentalData";

export const metadata = {
  title: "Sleek Studio · Signature Luxury, Accra",
  description:
    "Luxury studio apartment at The Signature, East Legon. Hosted by Samuel Polley. Enquire for short lets and extended stays in Accra.",
  openGraph: {
    title: "Sleek Studio: Signature Luxury | Accra",
    description:
      "Sixth-floor studio at The Signature, East Legon — floating queen bed, balcony, pools, gym, and cinema.",
    images: [{ url: "/rental/01-hero.jpg", alt: rentalListing.photos[0].alt }],
  },
};

export const dynamic = "force-static";

const rentalNavLinks: NavLink[] = [
  { href: "#gallery", label: "Gallery" },
  { href: "#amenities", label: "Amenities" },
  { href: "#location", label: "Location" },
  { href: "#enquire", label: "Enquire" },
  { href: "/", label: "Samuel" },
];

const { capacity, rating, links } = rentalListing;

export default function RentalPage() {
  return (
    <main className="rentalPage" id="top">
      <section className="rentalHero">
        <SiteHeader
          brand={brand}
          variant="static"
          reversed
          homeHref="/rental"
          navLinks={rentalNavLinks}
        />
        <img
          className="rentalHeroImage"
          src={rentalListing.photos[0].src}
          alt={rentalListing.photos[0].alt}
          width={1200}
          height={540}
          fetchPriority="high"
        />
        <div className="rentalHeroShade" />
        <div className="rentalHeroCopy">
          <p className="eyebrow">Short let · East Legon, Accra</p>
          <h1>{rentalListing.title}</h1>
          <p className="rentalHeroLead">
            {rentalListing.building} · {rentalListing.location}
          </p>
          <ul className="rentalMeta" aria-label="Listing details">
            <li>
              {capacity.guests} guests · {capacity.beds} bed · {capacity.baths}{" "}
              bath
            </li>
            <li>
              {rating.average} · {rating.count} reviews
            </li>
          </ul>
        </div>
      </section>

      <section className="rentalIntro">
        <p className="sectionLabel">The studio</p>
        <h2>
          Comfort and style on the <em>sixth floor.</em>
        </h2>
        <p>{rentalListing.summary}</p>
        <p>{rentalListing.extended}</p>
      </section>

      <section className="rentalHighlights">
        {rentalListing.highlights.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </section>

      <section className="rentalGallery" id="gallery">
        <div className="rentalGalleryHeading">
          <p className="sectionLabel">Photo tour</p>
          <h2>Inside and out.</h2>
        </div>
        <div className="rentalGalleryGrid">
          {rentalListing.photos.map((photo) => (
            <figure key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      <section className="rentalAmenities" id="amenities">
        <p className="sectionLabel">What this place offers</p>
        <div className="rentalAmenitiesGrid">
          <div>
            <h3>In the studio</h3>
            <ul>
              {rentalListing.unitFeatures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="rentalAmenityTags">
              {rentalListing.amenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>At The Signature</h3>
            <ul>
              {rentalListing.buildingAmenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="rentalRatings">
        <p className="sectionLabel">Guest reviews</p>
        <div className="rentalRatingsGrid">
          <p className="rentalRatingScore">
            {rating.average}
            <span>out of 5 · {rating.count} reviews</span>
          </p>
          <ul>
            {rentalListing.ratingBreakdown.map((item) => (
              <li key={item.label}>
                <span>{item.label}</span>
                <span>{item.score}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rentalLocation" id="location">
        <p className="sectionLabel">East Legon</p>
        <h2>At home in Accra.</h2>
        <p>{rentalListing.neighborhood}</p>
        <p>{rentalListing.space}</p>
      </section>

      <section className="rentalContact contact" id="enquire">
        <p className="sectionLabel">Enquire & book</p>
        <h2>
          Stay at The Signature.
          <br />
          <em>Hosted by Samuel.</em>
        </h2>
        <p>
          For availability, rates, and longer stays, message directly or book on
          Airbnb. Response rate {rentalListing.host.responseRate}; typically
          replies {rentalListing.host.responseTime}.
        </p>
        <div className="contactLinks">
          <a href={links.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp {links.whatsappLabel}
          </a>
          <a href={links.airbnb} target="_blank" rel="noreferrer">
            Book on Airbnb
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <BrandLogo brand={brand} reversed href="/" />
        <span>
          <Link href="/">Samuel Polley</Link> · <Link href="/rental">Accra stay</Link>
        </span>
        <span>© 2026 Polley Consulting</span>
      </footer>
    </main>
  );
}