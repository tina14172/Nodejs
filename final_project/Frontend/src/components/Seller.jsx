import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Modal, Row, Col } from "react-bootstrap";
import {
  FaAngleLeft,
  FaAngleRight,
  FaHeart,
  FaRegHeart,
  FaSearchPlus,
  FaShoppingCart,
} from "react-icons/fa";
import "./ui/Seller.css";

const SHOP = "https://theme683-wholesale-store.myshopify.com";
const money = (n) => `$${n.toFixed(2)}`;
const priceText = ({ price, priceMax }) =>
  priceMax ? `${money(price)} – ${money(priceMax)}` : money(price);

// status: "add" (default) | "variant" | "unavailable"
const RAW_ITEMS = [
  {
    handle: "burts_bees_baby_bee_getting_started_gift_set",
    version: 1557401575,
    title: "Burt's Bees Baby Bee Getting Started Gift Set",
    price: 12,
    status: "unavailable",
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
  {
    handle: "cressi_pro_light_open_heel_diving_fin",
    version: 1557401538,
    title: "Cressi Pro Light Open Heel Diving Fin",
    price: 55,
    compareAt: 65,
  },
  {
    handle: "douwe_egberts_excellent_aroma_whole_beans_coffee_17_6_ounce_package",
    version: 1557401532,
    title: "Douwe Egberts Excellent Aroma Whole Beans Coffee 17.6 Ounce Package",
    price: 31,
    status: "unavailable",
  },
  {
    handle: "golden_state_fruit_california_fruit_gift_box",
    version: 1557401525,
    title: "Golden State Fruit California Fruit Gift Box",
    price: 45,
    priceMax: 51,
    status: "variant",
  },
  {
    handle: "jack_wolfskin_mens_gecko_fleece_pullover",
    version: 1557401510,
    title: "Jack Wolfskin Men's Gecko Fleece Pullover",
    price: 46,
  },
  {
    handle: "jameson_12_year_old_special_reserve_700ml",
    version: 1557401498,
    title: "Jameson 12 Year Old Special Reserve 700mL",
    price: 69,
    priceMax: 89,
    status: "variant",
  },
  {
    handle: "spring_chocolate_sweets_and_treats_gift_basket",
    version: 1557401486,
    title: "Spring Chocolate Sweets and Treats Gift Basket",
    price: 10,
    status: "unavailable",
  },
];

// Local image:  public/images/sellers/seller-1.png ... seller-9.png
// If a local file is missing, the demo store's image is tried next,
// and if that fails too a grey placeholder is shown.
const ITEMS = RAW_ITEMS.map((item, i) => ({
  ...item,
  href: `/products/${item.handle}`,
  image: `/images/seller-${i + 1}.png`,
  remoteImage: `${SHOP}/cdn/shop/products/${item.handle}_1_377x377_crop_top.png?v=${item.version}`,
}));

function ProductImage({ item }) {
  const [stage, setStage] = useState(0); // 0 local, 1 demo store, 2 placeholder

  if (stage > 1) {
    return <span className="seller-card__placeholder">Image not available</span>;
  }
  return (
    <img
      src={stage === 0 ? item.image : item.remoteImage}
      alt={item.title}
      loading="lazy"
      onError={() => setStage((s) => s + 1)}
    />
  );
}

function CartButton({ item, onAddToCart }) {
  if (item.status === "unavailable") {
    return (
      <button type="button" className="seller-card__cart" disabled>
        Unavailable
      </button>
    );
  }
  if (item.status === "variant") {
    return (
      <Link to={item.href} className="seller-card__cart">
        <FaShoppingCart /> Choose variant
      </Link>
    );
  }
  return (
    <button
      type="button"
      className="seller-card__cart"
      onClick={() => onAddToCart(item)}
    >
      <FaShoppingCart /> Add to cart
    </button>
  );
}

function SellerCard({ item, onAddToCart, onQuickView }) {
  const [wished, setWished] = useState(false);

  return (
    <article className="seller-card">
      <Link to={item.href} className="seller-card__media" aria-label={item.title}>
        <ProductImage item={item} />
      </Link>

      <h3 className="seller-card__title">
        <Link to={item.href} title={item.title}>
          {item.title}
        </Link>
      </h3>

      <p className="seller-card__price">
        {item.compareAt && <del>{money(item.compareAt)}</del>}
        <span>{priceText(item)}</span>
      </p>

      {/* Shown on hover (always visible on touch screens) */}
      <div className="seller-card__actions">
        <CartButton item={item} onAddToCart={onAddToCart} />

        <span className="seller-card__icons">
          <button
            type="button"
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={wished}
            onClick={() => setWished((w) => !w)}
          >
            {wished ? <FaHeart /> : <FaRegHeart />}
          </button>
          <button
            type="button"
            aria-label="Quick view"
            onClick={() => onQuickView(item)}
          >
            <FaSearchPlus />
          </button>
        </span>
      </div>
    </article>
  );
}

export default function Seller({ onAddToCart = () => {} }) {
  const trackRef = useRef(null);
  const [quick, setQuick] = useState(null);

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
    <section className="seller">
      <Container>
        <h2 className="seller__title">Best sellers in sport shoes category</h2>

        <div className="seller__carousel">
          <button
            type="button"
            className="seller__arrow seller__arrow--prev"
            onClick={() => scroll(-1)}
            aria-label="Previous products"
          >
            <FaAngleLeft />
          </button>

          <div className="seller__track" ref={trackRef}>
            {ITEMS.map((item) => (
              <div className="seller__item" key={item.handle}>
                <SellerCard
                  item={item}
                  onAddToCart={onAddToCart}
                  onQuickView={setQuick}
                />
              </div>
            ))}
          </div>

          <button
            type="button"
            className="seller__arrow seller__arrow--next"
            onClick={() => scroll(1)}
            aria-label="Next products"
          >
            <FaAngleRight />
          </button>
        </div>
      </Container>

      {/* Delivery / pickup banners */}
      <Container>
        <div className="seller-services">
          <Link
            to="/collections/computers-and-printers"
            className="service service--delivery"
          >
            <span className="service__text">
              <span className="service__lead">
                Free 2-Day Delivery On Millions Of Items
              </span>
              <span className="service__sub">On orders of $35 or more</span>
            </span>
            <img src="/images/service-1.png" alt="" loading="lazy" />
          </Link>

          <Link to="/collections/all" className="service service--pickup">
            <span className="service__text">
              <span className="service__lead">Fast Store Pickup.</span>
              <span className="service__sub">Ready in one hour.</span>
            </span>
            <img src="/images/service-2.png" alt="" loading="lazy" />
          </Link>
        </div>
      </Container>

      {/* Quick view popup */}
      <Modal
        show={!!quick}
        onHide={() => setQuick(null)}
        centered
        size="lg"
        className="seller-modal"
      >
        {quick && (
          <>
            <Modal.Header closeButton>
              <Modal.Title as="h5">{quick.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Row className="align-items-center g-4">
                <Col md={6}>
                  <div className="seller-modal__image">
                    <ProductImage item={quick} />
                  </div>
                </Col>
                <Col md={6}>
                  <p className="seller-card__price">
                    {quick.compareAt && <del>{money(quick.compareAt)}</del>}
                    <span>{priceText(quick)}</span>
                  </p>
                  <CartButton
                    item={quick}
                    onAddToCart={(item) => {
                      onAddToCart(item);
                      setQuick(null);
                    }}
                  />
                </Col>
              </Row>
            </Modal.Body>
          </>
        )}
      </Modal>
    </section>
  );
}