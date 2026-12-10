import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import "./ui/Gift.css";

// Images: public/images/gifts/gift-1.jpg ... gift-4.jpg
const IMAGES = "/images";

export default function Gift() {
  return (
    <section className="gift">
      <Container>
        <h2 className="gift__title">Find the perfect gift</h2>

        <div className="gift-grid">
          {/* Left: two small tiles on top, one wide tile below */}
          <div className="gift-left">
            <Link
              to="/collections/health-and-beauty"
              className="gift-tile gift-tile--beauty"
            >
              <img src={`${IMAGES}/gift-1.jpg`} alt="" loading="lazy" />
              <span className="gift-label gift-label--beauty">
                Beauty Must-Haves
              </span>
            </Link>

            <Link
              to="/collections/clothing-and-accessories"
              className="gift-tile gift-tile--trendy"
            >
              <img src={`${IMAGES}/gift-2.jpg`} alt="" loading="lazy" />
              <span className="gift-label gift-label--trendy">
                Trendy Summer
              </span>
            </Link>

            <Link
              to="/collections/computers-and-printers"
              className="gift-tile gift-tile--wide"
            >
              <img src={`${IMAGES}/gift-3.jpg`} alt="" loading="lazy" />
              <span className="gift-label gift-label--electronics">
                Top Electronics Deals Picks
              </span>
            </Link>
          </div>

          {/* Right: tall image with the title underneath */}
          <div className="gift-right">
            <Link
              to="/collections/goods-for-children"
              className="gift-tile gift-tile--tall"
              tabIndex={-1}
              aria-hidden="true"
            >
              <img src={`${IMAGES}/gift-4.jpg`} alt="" loading="lazy" />
            </Link>
            <Link to="/collections/goods-for-children" className="gift-caption">
              50% Off Select Baby Clothing
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}