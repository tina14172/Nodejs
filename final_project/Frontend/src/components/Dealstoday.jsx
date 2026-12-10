import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "react-bootstrap";
import {
  FaAngleLeft,
  FaAngleRight,
  FaHeart,
  FaRegHeart,
} from "react-icons/fa";
import "./ui/DealsToday.css";

const money = (n) => `$${n.toFixed(2)}`;

// status: "add" (default) | "variant" | "unavailable"
const RAW_DEALS = [
  {
    handle: "air_jordan_baby_infant_3pcs_sets_bodysuit_layette_oneies",
    version: 1557401622,
    title: "Air Jordan Baby infant 3Pcs sets bodysuit layette oneies",
    price: 40,
    compareAt: 219,
  },
  {
    handle: "5_piece_5_5_9_75_inches_nesting_mixing_bowl_set",
    version: 1557401632,
    title: "5 Piece 5.5 9.75 Inches Nesting Mixing Bowl Set",
    price: 10,
    priceMax: 14,
    status: "variant",
  },
  {
    handle: "alexander_mcqueen_344023buk0o_2305",
    version: 1557401614,
    title: "Alexander McQueen 344023BUK0O 2305",
    price: 299,
    status: "unavailable",
  },
  {
    handle: "alka_seltzer_original_effervescent_tablets_72_count",
    version: 1557401606,
    title: "Alka seltzer Original Effervescent Tablets 72 Count",
    price: 6,
    priceMax: 9,
    status: "variant",
  },
  {
    handle: "anne_klein_womens_cap_sleeve_asymmetrical_neck_ruffle_dress",
    version: 1557401597,
    title: "Anne Klein Women's Cap Sleeve Asymmetrical Neck Ruffle Dress",
    price: 129,
  },
  {
    handle: "antica_formula_carpano_vermouth_1l",
    version: 1557401591,
    title: "Antica Formula Carpano Vermouth 1L",
    price: 12,
    priceMax: 14,
    status: "variant",
  },
  {
    handle: "burts_bees_baby_bee_getting_started_gift_set",
    version: 1557401575,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    price: 12,
    status: "unavailable",
  },
  {
    handle: "canon_powershot_elph_340_hs_16mp_digital_camera_black",
    version: 1557401563,
    title: "Canon PowerShot ELPH 340 HS 16MP Digital Camera Black",
    price: 165,
    priceMax: 180,
    status: "variant",
  },
  {
    handle: "celtic_cross_iphone_6_case_eco_friendly_bamboo_wood_cover",
    version: 1557401555,
    title: "Celtic Cross iPhone 6 Case Eco Friendly Bamboo Wood Cover",
    price: 22,
  },
  {
    handle: "chefn_buttercup_butter_maker",
    version: 1557401546,
    title: "Chef'n Buttercup Butter Maker",
    price: 12,
    priceMax: 14,
    status: "variant",
  },
];

const SHOP = "https://theme683-wholesale-store.myshopify.com";

// Local image:  public/images/deals/deal-1.png ... deal-10.png
// If a local file is missing, the demo store's image is tried next,
// and if that fails too a grey placeholder is shown.
const DEALS = RAW_DEALS.map((deal, i) => ({
  ...deal,
  image: `/images/deals/deal-${i + 1}.png`,
  remoteImage: `${SHOP}/cdn/shop/products/${deal.handle}_1_377x377_crop_top.png?v=${deal.version}`,
}));

function DealCard({ deal, onAddToCart }) {
  const [wished, setWished] = useState(false);
  const [imgStage, setImgStage] = useState(0); // 0 local, 1 demo store, 2 placeholder
  const { handle, title, price, priceMax, compareAt, status = "add" } = deal;
  const href = `/products/${handle}`;

  return (
    <article className="deal">
      <div className="deal__media">
        <Link to={href} className="deal__imglink" aria-label={title}>
          {imgStage < 2 ? (
            <img
              src={imgStage === 0 ? deal.image : deal.remoteImage}
              alt={title}
              loading="lazy"
              onError={() => setImgStage((stage) => stage + 1)}
            />
          ) : (
            <span className="deal__placeholder">Image not available</span>
          )}
        </Link>

        <button
          type="button"
          className={`deal__wish${wished ? " is-active" : ""}`}
          aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wished}
          onClick={() => setWished((w) => !w)}
        >
          {wished ? <FaHeart /> : <FaRegHeart />}
        </button>

        <div className="deal__cta">
          {status === "add" && (
            <button type="button" onClick={() => onAddToCart(deal)}>
              Add to cart
            </button>
          )}
          {status === "variant" && <Link to={href}>Choose variant</Link>}
          {status === "unavailable" && (
            <button type="button" disabled>
              Unavailable
            </button>
          )}
        </div>
      </div>

      <h3 className="deal__title">
        <Link to={href} title={title}>
          {title}
        </Link>
      </h3>

      <p className="deal__price">
        {compareAt && <del>{money(compareAt)}</del>}
        <span>
          {priceMax ? `${money(price)} – ${money(priceMax)}` : money(price)}
        </span>
      </p>
    </article>
  );
}

export default function DealsToday({ onAddToCart = () => {} }) {
  const trackRef = useRef(null);

  // Scroll one "page" of cards; wrap around at both ends
  const scroll = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    const atStart = el.scrollLeft <= 2;

    if (direction > 0 && atEnd) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && atStart) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: direction * (el.clientWidth + gap), behavior: "smooth" });
    }
  };

  return (
    <section className="deals">
      <Container>
        <h2 className="deals__title">Today's Deals</h2>

        <div className="deals__carousel">
          <button
            type="button"
            className="deals__arrow deals__arrow--prev"
            onClick={() => scroll(-1)}
            aria-label="Previous deals"
          >
            <FaAngleLeft />
          </button>

          <div className="deals__track" ref={trackRef}>
            {DEALS.map((deal) => (
              <div className="deals__item" key={deal.handle}>
                <DealCard deal={deal} onAddToCart={onAddToCart} />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="deals__arrow deals__arrow--next"
            onClick={() => scroll(1)}
            aria-label="Next deals"
          >
            <FaAngleRight />
          </button>
        </div>
      </Container>
    </section>
  );
}