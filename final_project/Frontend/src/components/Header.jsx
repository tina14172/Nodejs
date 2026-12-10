import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Nav,
  Navbar,
  Dropdown,
} from "react-bootstrap";
import { FaUser, FaHeart, FaShoppingCart } from "react-icons/fa";
import "./ui/Header.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "Catalog", href: "/catalog" },
  { label: "Sale", href: "/sale" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
];

const CURRENCIES = ["USD", "EUR", "GBP", "INR"];

function Logo() {
  return (
    <svg
      className="site-logo"
      viewBox="0 0 58 58"
      role="img"
      aria-label="Store logo"
    >
      <rect width="58" height="58" rx="10" fill="#6ebdf5" />
      <circle cx="29" cy="29" r="16" fill="#fff" />
      <circle cx="29" cy="29" r="8" fill="#6ebdf5" />
    </svg>
  );
}

export default function Header({ cartCount = 0, activePath = "/" }) {
  const [query, setQuery] = useState("");
  const [currency, setCurrency] = useState("USD");

  const handleSearch = (e) => {
    e.preventDefault();
    // Replace with your own search logic / router navigation
    console.log("Search:", query);
  };

  return (
    <header className="site-header">
      {/* Top bar */}
      <div className="top-bar">
        <Container className="d-flex justify-content-between align-items-center">
          <span className="top-bar__phone">
            Order online or call us (1800) 000 8888
          </span>

          <div className="d-flex align-items-center gap-4">
            <a href="/account" className="top-bar__link" aria-label="Account">
              <FaUser />
            </a>
            <a href="/wishlist" className="top-bar__link">
              <FaHeart className="me-2" />
              Wishlist
            </a>
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="link"
                className="top-bar__link currency-toggle"
              >
                {currency}
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {CURRENCIES.map((c) => (
                  <Dropdown.Item
                    key={c}
                    active={c === currency}
                    onClick={() => setCurrency(c)}
                  >
                    {c}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Container>
      </div>

      {/* Logo, search, cart */}
      <Container className="main-bar">
        <Row className="align-items-center g-3">
          <Col xs="auto">
            <a href="/" aria-label="Home">
              <Logo />
            </a>
          </Col>

          <Col xs={12} md className="order-3 order-md-2">
            <Form className="search-form d-flex" onSubmit={handleSearch}>
              <Form.Control
                type="search"
                placeholder="Search"
                aria-label="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-form__input"
              />
              <Button type="submit" className="search-form__btn">
                Search
              </Button>
            </Form>
          </Col>

          <Col xs="auto" className="ms-auto order-2 order-md-3">
            <a href="/cart" className="cart-link">
              <FaShoppingCart className="me-2" />
              <strong>My Cart:</strong>
              <span className="ms-2 cart-link__count">
                {cartCount} item(s)
              </span>
            </a>
          </Col>
        </Row>
      </Container>

      {/* Main navigation */}
      <Navbar expand="lg" className="main-nav">
        <Container>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="w-100 justify-content-between">
              {NAV_LINKS.map(({ label, href }) => (
                <Nav.Link
                  key={label}
                  href={href}
                  className={href === activePath ? "active" : ""}
                >
                  {label}
                </Nav.Link>
              ))}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}