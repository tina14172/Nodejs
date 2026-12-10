import { useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import "./ui/Brand.css";

// Logos: public/images/brands/brand-1.png ... brand-12.png
// `to` is the page opened when a logo is clicked.
const BRANDS = [
  { name: "Level Shoes", to: "/collections/all" },
  { name: "Geox", to: "/collections/all" },
  { name: "Sava", to: "/collections/all" },
  { name: "Boxfresh", to: "/collections/all" },
  { name: "Ahinsa Shoes", to: "/collections/all" },
  { name: "Converse", to: "/collections/all" },
  { name: "Lacoste", to: "/collections/all" },
  { name: "Jimmy Choo", to: "/collections/all" },
  { name: "Pleaser", to: "/collections/all" },
  { name: "Ellie", to: "/collections/all" },
  { name: "Clarks", to: "/collections/all" },
  { name: "New Balance", to: "/collections/all" },
].map((brand, i) => ({ ...brand, image: `/images/brand-${i + 1}.png` }));

function BrandLogo({ brand }) {
  const [failed, setFailed] = useState(false);

  // If the image file is missing, show the brand name instead
  if (failed) return <span className="brand__name">{brand.name}</span>;

  return (
    <img
      src={brand.image}
      alt={brand.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function Brand() {
  return (
    <section className="brand">
      <Container>
        <h2 className="brand__title">Shop by brand</h2>

        <ul className="brand__grid">
          {BRANDS.map((brand) => (
            <li key={brand.name}>
              <Link to={brand.to} className="brand__link" aria-label={brand.name}>
                <BrandLogo brand={brand} />
              </Link>
            </li>
          ))}
        </ul>

        <div className="brand__more-wrap">
          <Link to="/collections/all" className="brand__more">
            See all brands
          </Link>
        </div>
      </Container>
    </section>
  );
}