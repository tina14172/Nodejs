import { useState } from "react";
import { Container, Row, Col, Button, Carousel } from "react-bootstrap";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import "./ui/HeroSection.css";

// Put hero-chair.png in src/assets/ (or change this path)
import chairImage from "/images/hero-chair.png";

/* Edit or add slides here. Each slide can use its own image. */
const SLIDES = [
  {
    id: 1,
    title: "We Ship Over 45 Million Products Worldwide",
    cta: "Shop now",
    href: "/collection",
    image: chairImage,
    alt: "Light blue chair with wooden legs",
  },
  {
    id: 2,
    title: "Furniture That Fits Every Room",
    cta: "Shop now",
    href: "/collection/furniture",
    image: chairImage,
    alt: "Light blue chair with wooden legs",
  },
  {
    id: 3,
    title: "New Arrivals Added Every Week",
    cta: "Shop now",
    href: "/catalog",
    image: chairImage,
    alt: "Light blue chair with wooden legs",
  },
];

export default function HeroSection({ slides = SLIDES }) {
  const [index, setIndex] = useState(0);
  const count = slides.length;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Featured"
    >
      {/* Container keeps the panel exactly as wide as the header content */}
      <Container>
        <div className="hero__frame">
          <Carousel
            activeIndex={index}
            onSelect={setIndex}
            controls={false}
            indicators={false}
            interval={6000}
            pause="hover"
            fade
          >
            {slides.map((slide) => (
              <Carousel.Item key={slide.id}>
                <Row className="hero__slide g-0 align-items-center">
                  <Col xs={12} md={7} lg={6} className="hero__copy">
                    <h1 className="hero__title">{slide.title}</h1>
                    <Button href={slide.href} className="hero__cta">
                      {slide.cta}
                    </Button>
                  </Col>
                  <Col md={5} lg={6} className="hero__media">
                    <img
                      src={slide.image}
                      alt={slide.alt || ""}
                      className="hero__image"
                    />
                  </Col>
                </Row>
              </Carousel.Item>
            ))}
          </Carousel>

          <div className="hero__arrows">
            <button type="button" onClick={prev} aria-label="Previous slide">
              <FaAngleLeft />
            </button>
            <button type="button" onClick={next} aria-label="Next slide">
              <FaAngleRight />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}