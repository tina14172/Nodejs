import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaChevronUp } from "react-icons/fa";
import "./ui/Footer.css";

const COLUMNS = [
  {
    title: "Categories",
    links: [
      { label: "Clothing and Accessories", href: "/categories/clothing" },
      { label: "Computers and Printers", href: "/categories/computers" },
      { label: "Food and Gift Baskets", href: "/categories/food" },
      { label: "Furniture", href: "/categories/furniture" },
      { label: "Gift Cards and Tickets", href: "/categories/gift-cards" },
      { label: "Goods for Children", href: "/categories/children" },
      { label: "Health and Beauty", href: "/categories/health-beauty" },
      { label: "Home and Decor", href: "/categories/home-decor" },
    ],
  },
  {
    title: "Information",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Catalog", href: "/catalog" },
      { label: "Contact Us", href: "/contact" },
      { label: "Collections", href: "/collections" },
      { label: "Password", href: "/password" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "My Account",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Log in", href: "/login" },
      { label: "My Addresses", href: "/account/addresses" },
      { label: "My Orders", href: "/account/orders" },
      { label: "Password", href: "/account/password" },
      { label: "Contact Us", href: "/contact" },
      { label: "Latest News", href: "/news" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Replace with your own newsletter API call
    console.log("Subscribe:", email);
    setEmail("");
  };

  return (
    <footer className="site-footer">
      {/* Newsletter band */}
      <section className="subscribe-band">
        <Container>
          <Row className="align-items-center gy-3">
            <Col lg={4}>
              <p className="subscribe-band__text">
                Subscribe to our emails for coupons, deals and more
              </p>
            </Col>
            <Col lg={8}>
              <Form className="d-flex" onSubmit={handleSubscribe}>
                <Form.Control
                  type="email"
                  required
                  placeholder="Enter your email"
                  aria-label="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="subscribe-band__input"
                />
                <Button type="submit" className="subscribe-band__btn">
                  Subscribe
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      {/* Link columns */}
      <Container className="footer-main">
        <Row className="gy-5">
          <Col xs={12} sm={6} lg={3}>
            <h3 className="footer-heading">About our company</h3>
            <p className="footer-about">
              What can be more convenient than having all the assortment of
              any-type-of-products in one place? When you don’t have to dash to
              different shops looking for a specific brand, whether it is a
              bathroom cleaner or an activity tracker. All-in-one-shop, this is
              a way to save your time and money.
            </p>
          </Col>

          {COLUMNS.map(({ title, links }) => (
            <Col key={title} xs={12} sm={6} lg={3}>
              <h3 className="footer-heading">{title}</h3>
              <ul className="footer-links">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </Col>
          ))}
        </Row>
      </Container>

      {/* Copyright */}
      <div className="footer-bottom">
        <Container>
          <p className="mb-0">©Shoprom. Powered by Shopify</p>
        </Container>
      </div>

      {/* Back to top */}
      <button
        type="button"
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <FaChevronUp />
      </button>
    </footer>
  );
}