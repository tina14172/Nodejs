import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import "./ui/Category.css";

// Category names (shown in Title Case by the CSS)
const TITLES = {
  "clothing-and-accessories": "Clothing and Accessories",
  "computers-and-printers": "Computers and Printers",
  "food-and-gift-baskets": "Food and Gift Baskets",
  furniture: "Furniture",
  "gift-cards-and-tickets": "Gift Cards and Tickets",
  "goods-for-children": "Goods for Children",
  "health-and-beauty": "Health and Beauty",
  "home-and-decor": "Home and Decor",
  frontpage: "Jewelry",
  "office-products": "Office Products",
  "pet-supplies": "Pet Supplies",
  sale: "Sale",
  "sport-and-fitness": "Sport and Fitness",
};

// One entry per card. `image` is in public/images/categories/.
// `seeAll` is the collection opened by the "See All" link.
const CARDS = [
  {
    image: "/images/category_1.jpg",
    seeAll: "clothing-and-accessories",
    links: [
      "clothing-and-accessories",
      "computers-and-printers",
      "food-and-gift-baskets",
      "furniture",
      "gift-cards-and-tickets",
      "goods-for-children",
      "health-and-beauty",
    ],
  },
  {
    image: "/images/category_2.jpg",
    seeAll: "computers-and-printers",
    links: [
      "home-and-decor",
      "frontpage",
      "office-products",
      "pet-supplies",
      "sale",
      "sport-and-fitness",
      "clothing-and-accessories",
    ],
  },
  {
    image: "/images/category_3.jpg",
    seeAll: "furniture",
    links: [
      "computers-and-printers",
      "furniture",
      "goods-for-children",
      "home-and-decor",
      "office-products",
      "sale",
      "sport-and-fitness",
    ],
  },
  {
    image: "/images/category_4.jpg",
    seeAll: "sport-and-fitness",
    links: [
      "food-and-gift-baskets",
      "furniture",
      "gift-cards-and-tickets",
      "goods-for-children",
      "health-and-beauty",
      "home-and-decor",
      "frontpage",
    ],
  },
  {
    image: "/images/category_5.jpg",
    seeAll: "health-and-beauty",
    links: [
      "frontpage",
      "office-products",
      "pet-supplies",
      "sale",
      "sport-and-fitness",
      "clothing-and-accessories",
      "computers-and-printers",
    ],
  },
  {
    image: "/images/category_6.jpg",
    seeAll: "gift-cards-and-tickets",
    links: [
      "sport-and-fitness",
      "pet-supplies",
      "frontpage",
      "health-and-beauty",
      "gift-cards-and-tickets",
      "food-and-gift-baskets",
      "clothing-and-accessories",
    ],
  },
];

export default function Category() {
  return (
    <section className="category">
      <Container>
        <Row className="gy-4 gx-5">
          {CARDS.map(({ image, seeAll, links }) => (
            <Col key={image} lg={6}>
              <div className="category-card">
                <Link
                  to={`/collections/${seeAll}`}
                  className="category-card__media"
                  tabIndex={-1}
                >
                  <img src={image} alt="" loading="lazy" />
                </Link>

                <div className="category-card__body">
                  <ul className="category-card__list">
                    {links.map((handle) => (
                      <li key={handle}>
                        <Link to={`/collections/${handle}`}>
                          {TITLES[handle]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/collections/${seeAll}`}
                    className="category-card__all"
                  >
                    See All
                  </Link>
                </div>
              </div>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-5">
          <Link to="/collections" className="category-more">
            See all categories
          </Link>
        </div>
      </Container>
    </section>
  );
}